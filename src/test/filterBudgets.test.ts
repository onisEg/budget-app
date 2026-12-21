import { describe, expect, it } from 'vitest'
import type { Budget, ServiceId } from '../types/budget'
import { filterBudgets, type BudgetQuery, type SortDirection, type SortField } from '../utils/filterBudgets'

function makeBudget(name: string, serviceIds: ServiceId[], total: number, createdAt: string): Budget {
    return {
        id: name,
        createdAt,
        total,
        webOptions: null,
        client: { name, phone: '666 666 666', email: 'test@example.com' },
        lines: serviceIds.map((id) => ({ id, name: id, price: 0 })),
    }
}

const ONA = makeBudget('Ona Costa', ['web', 'seo'], 980, '2026-01-10T10:00:00.000Z')
const JOAN = makeBudget('Joan Farrés', ['ads', 'seo'], 700, '2026-01-12T10:00:00.000Z')
const BUDGETS = [ONA, JOAN]

const DEFAULT_QUERY: BudgetQuery = {
    search: '',
    service: 'all',
    sortField: 'date',
    sortDirection: 'desc',
}

function names(budgets: Budget[]) {
    return budgets.map((budget) => budget.client.name)
}

describe('Budget history search, filter and sort', () => {
    it('ignores case and accents when searching', () => {
        const result = filterBudgets(BUDGETS, { ...DEFAULT_QUERY, search: 'farres' })

        expect(names(result)).toEqual(['Joan Farrés'])
    })

    it('returns an empty list when nothing matches', () => {
        const result = filterBudgets(BUDGETS, { ...DEFAULT_QUERY, search: 'Maria' })

        expect(result).toEqual([])
    })

    it.each([
        ['date', 'desc', 'Joan Farrés'],
        ['amount', 'desc', 'Ona Costa'],
        ['name', 'asc', 'Joan Farrés'],
    ] as [SortField, SortDirection, string][])(
        'sorts by %s %s with %s first',
        (sortField, sortDirection, first) => {
            const result = filterBudgets(BUDGETS, { ...DEFAULT_QUERY, sortField, sortDirection })

            expect(names(result)[0]).toBe(first)
        },
    )

    it('filters by service', () => {
        const result = filterBudgets(BUDGETS, { ...DEFAULT_QUERY, service: 'web' })

        expect(names(result)).toEqual(['Ona Costa'])
    })

    it('combines search, filter and sorting', () => {
        const result = filterBudgets(BUDGETS, {
            search: 'o',
            service: 'seo',
            sortField: 'name',
            sortDirection: 'asc',
        })

        expect(names(result)).toEqual(['Joan Farrés', 'Ona Costa'])
    })
})