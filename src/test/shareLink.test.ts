import { describe, expect, it } from 'vitest'
import type { Budget } from '../types/budget'
import { createShareUrl, parseSharedBudget, SHARE_PARAM } from '../utils/shareLink'

const BUDGET: Budget = {
    id: 'abc-123',
    createdAt: '2026-12-21T10:00:00.000Z',
    client: { name: 'Joan Farrés', phone: '666 666 666', email: 'joan@example.com' },
    lines: [{ id: 'seo', name: 'SEO', price: 300 }],
    webOptions: null,
    total: 300,
}
const ORIGIN = 'https://budget-app.vercel.app'

describe('Share link', () => {
    it('creates a link to the budget page', () => {
        const url = new URL(createShareUrl(BUDGET, ORIGIN))

        expect(url.origin).toBe(ORIGIN)
        expect(url.pathname).toBe('/budget/abc-123')
    })

    it('reads back the same budget from the link, accents included', () => {
        const url = new URL(createShareUrl(BUDGET, ORIGIN))

        expect(parseSharedBudget(url.searchParams.get(SHARE_PARAM))).toEqual(BUDGET)
    })

    it.each([
        ['missing', null],
        ['not JSON', 'hello'],
        ['incomplete', '{"id":"abc-123"}'],
    ])('returns null when the data is %s', (_description, value) => {
        expect(parseSharedBudget(value)).toBeNull()
    })
})