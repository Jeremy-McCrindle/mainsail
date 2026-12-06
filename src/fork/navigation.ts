// Fork addition: where a route's sidebar entry leads. A route with `mobileHref` opens that
// address in a new tab on a phone instead of showing the route inside Mainsail.
import type { AppRoute } from '@/routes'
import type { Place } from '@/fork/discover'

export interface NaviLink {
    to?: string
    href?: string
    target?: string
}

export function routeNaviLink(route: AppRoute, isMobile: boolean, place: Place = window.location): NaviLink {
    if (isMobile && route.mobileHref) return { href: route.mobileHref(place), target: '_blank' }

    return { to: route.path }
}
