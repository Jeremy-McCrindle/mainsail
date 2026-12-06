// Fork addition: Discover, the model search service that runs beside Mainsail on the printer's
// host. It is served on its own port, so its page has its own origin and cannot reach
// Moonraker. On desktop Mainsail shows it in a sandboxed frame; on a phone the sidebar opens
// it in a new tab, where it has its own phone layout.
import { mdiCompass } from '@mdi/js'
import type { AppRoute } from '@/routes'

export const DISCOVER_PORT = 8093

// Discover runs its own code and calls its own service (same-origin to itself, never to
// Mainsail), takes typed input, and opens model pages in a new, unsandboxed tab.
export const DISCOVER_FRAME_SANDBOX =
    'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox'

export type Place = Pick<Location, 'hostname'>

/** Discover's page on the host Mainsail was opened from; `embed` asks for the framed look. */
export function discoverUrl(place: Place, embed = false): string {
    // Discover serves plain HTTP only.
    const url = `http://${place.hostname}:${DISCOVER_PORT}/`
    return embed ? `${url}?embed=1` : url
}

export const discoverRoute: AppRoute = {
    name: 'discover',
    title: 'Discover',
    path: '/discover',
    icon: mdiCompass,
    component: () => import('./pages/DiscoverPage.vue'),
    // Discover does not depend on the printer, so it stays reachable when Klipper is down.
    alwaysShow: true,
    showInNavi: true,
    position: 100,
    fullscreen: true,
    mobileHref: (place) => discoverUrl(place),
}
