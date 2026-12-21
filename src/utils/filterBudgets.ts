import type { Budget, ServiceId } from '../types/budget'

export type SortField = 'date' | 'amount' | 'name'
export type SortDirection = 'asc' | 'desc'
export type ServiceFilter = ServiceId | 'all'

export interface BudgetQuery {
    search: string
    service: ServiceFilter
    sortField: SortField
    sortDirection: SortDirection
}

export function normalizeText(text: string): string {
    return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
}

const COMPARATORS: Record<SortField, (a: Budget, b: Budget) => number> = {
    date: (a, b) => a.createdAt.localeCompare(b.createdAt),
    amount: (a, b) => a.total - b.total,
    name: (a, b) => a.client.name.localeCompare(b.client.name),
}

export function filterBudgets(budgets: Budget[], query: BudgetQuery): Budget[] {
    const search = normalizeText(query.search)
    const direction = query.sortDirection === 'asc' ? 1 : -1

    return budgets
        .filter((budget) => {
            const matchesSearch = normalizeText(budget.client.name).includes(search)
            const matchesService =
                query.service === 'all' || budget.lines.some((line) => line.id === query.service)
            return matchesSearch && matchesService
        })
        .sort((a, b) => COMPARATORS[query.sortField](a, b) * direction)
}