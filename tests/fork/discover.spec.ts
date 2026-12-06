import { describe, expect, it } from 'vitest'
import { DISCOVER_FRAME_SANDBOX, discoverRoute, discoverUrl } from '@/fork/discover'
import { routeNaviLink } from '@/fork/navigation'

const PLACE = { hostname: 'printer.local' }

describe('discoverUrl', () => {
    it("points at Discover's port on the host Mainsail was opened from", () => {
        expect(discoverUrl(PLACE)).toBe('http://printer.local:8093/')
        expect(discoverUrl({ hostname: '192.0.2.7' })).toBe('http://192.0.2.7:8093/')
        expect(discoverUrl({ hostname: '[2001:db8::7]' })).toBe('http://[2001:db8::7]:8093/')
    })

    it('asks for the framed look when embedded', () => {
        expect(discoverUrl(PLACE, true)).toBe('http://printer.local:8093/?embed=1')
    })
})

describe('the Discover frame', () => {
    it('lets Discover run, reach its own service and open model pages in a new tab, and nothing more', () => {
        expect(DISCOVER_FRAME_SANDBOX.split(' ').sort()).toEqual([
            'allow-forms',
            'allow-popups',
            'allow-popups-to-escape-sandbox',
            'allow-same-origin',
            'allow-scripts',
        ])
    })
})

describe('the Discover route', () => {
    it('is in the sidebar whatever state Klipper is in, after the upstream pages', () => {
        expect(discoverRoute).toMatchObject({
            name: 'discover',
            title: 'Discover',
            path: '/discover',
            showInNavi: true,
            alwaysShow: true,
            fullscreen: true,
            position: 100,
        })
    })
})

describe('routeNaviLink', () => {
    const dashboard = { title: 'Dashboard', path: '/', component: null, alwaysShow: true, showInNavi: true }

    it('leads to the route itself', () => {
        expect(routeNaviLink(dashboard, false, PLACE)).toEqual({ to: '/' })
        expect(routeNaviLink(dashboard, true, PLACE)).toEqual({ to: '/' })
    })

    it('shows Discover inside Mainsail on desktop', () => {
        expect(routeNaviLink(discoverRoute, false, PLACE)).toEqual({ to: '/discover' })
    })

    it('opens Discover in a new tab on a phone, where it has its own phone layout', () => {
        expect(routeNaviLink(discoverRoute, true, PLACE)).toEqual({
            href: 'http://printer.local:8093/',
            target: '_blank',
        })
    })
})
