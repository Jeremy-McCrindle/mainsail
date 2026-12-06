import { resetFakeMoonraker } from '../support/fake-moonraker'

// The Discover tab (a fork addition): on desktop the sidebar shows Discover, the model search
// service on port 8093 of the same host, inside Mainsail in a sandboxed frame; on a phone the
// entry opens Discover in a new tab. Discover itself is not running here, so only the frame's
// address and sandbox are checked, never its content.

const READY_TIMEOUT_MS = 20000
const DISCOVER = /^http:\/\/[^/]+:8093\/$/
const DISCOVER_EMBEDDED = /^http:\/\/[^/]+:8093\/\?embed=1$/

describe('Discover', () => {
    beforeEach(() => {
        resetFakeMoonraker()
    })

    it('shows Discover inside Mainsail from the sidebar on desktop', () => {
        cy.viewport(1440, 900)
        cy.visit('/')
        cy.get('nav', { timeout: READY_TIMEOUT_MS }).contains('a', 'Discover').click()
        cy.location('pathname').should('eq', '/discover')
        cy.get('iframe.discover-frame').should('have.attr', 'src').and('match', DISCOVER_EMBEDDED)
        cy.get('iframe.discover-frame').should(
            'have.attr',
            'sandbox',
            'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox'
        )
    })

    it('opens Discover in a new tab from the sidebar on a phone', () => {
        cy.viewport(390, 844)
        cy.visit('/')
        cy.get('nav', { timeout: READY_TIMEOUT_MS })
            .contains('a', 'Discover')
            .should('have.attr', 'target', '_blank')
            .and('have.attr', 'href')
            .and('match', DISCOVER)
    })

    it('offers a link instead of the frame when the page is opened on a phone', () => {
        cy.viewport(390, 844)
        cy.visit('/discover')
        cy.contains('a', 'Open Discover', { timeout: READY_TIMEOUT_MS })
            .should('have.attr', 'target', '_blank')
            .and('have.attr', 'href')
            .and('match', DISCOVER)
        cy.get('iframe.discover-frame').should('not.exist')
    })
})
