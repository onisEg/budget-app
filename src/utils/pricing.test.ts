import { describe, expect, it } from 'vitest'
import type { ServiceId } from '../types/budget'
import { calculateServicePrice, calculateTotal } from '../utils/pricing'

const DEFAULT_WEB_OPTIONS = { pages: 1, languages: 1 }

describe('Price calculation', () => {
    it('is 0 € when no service is selected', () => {
        expect(calculateTotal([], DEFAULT_WEB_OPTIONS)).toBe(0)
    })

    it.each([
        [['seo'], 300],
        [['ads'], 400],
        [['seo', 'ads'], 700],
    ] as [ServiceId[], number][])('services %j cost %i €', (services, total) => {
        expect(calculateTotal(services, DEFAULT_WEB_OPTIONS)).toBe(total)
    })

    it.each([
        [1, 1, 560],
        [1, 3, 620],
        [4, 2, 680],
    ])('Web with %i pages and %i languages costs %i €', (pages, languages, total) => {
        expect(calculateTotal(['web'], { pages, languages })).toBe(total)
    })

    it('adds all services together', () => {
        expect(calculateTotal(['seo', 'ads', 'web'], DEFAULT_WEB_OPTIONS)).toBe(1260)
    })

    it('throws for an unknown service', () => {
        expect(() =>
            calculateServicePrice('design' as ServiceId, DEFAULT_WEB_OPTIONS),
        ).toThrow()
    })
})