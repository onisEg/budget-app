import type { Budget } from '../types/budget'

export const SHARE_PARAM = 'data'

export function createShareUrl(budget: Budget, origin: string): string {
    const url = new URL(`/budget/${budget.id}`, origin)
    url.searchParams.set(SHARE_PARAM, JSON.stringify(budget))
    return url.toString()
}

export function parseSharedBudget(value: string | null): Budget | null {
    if (!value) {
        return null
    }

    try {
        const budget = JSON.parse(value) as Budget
        const isComplete =
            typeof budget.id === 'string' &&
            typeof budget.total === 'number' &&
            Array.isArray(budget.lines) &&
            typeof budget.client?.name === 'string'

        return isComplete ? budget : null
    } catch {
        return null
    }
}