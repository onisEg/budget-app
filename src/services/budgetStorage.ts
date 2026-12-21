import type { Budget } from '../types/budget'

export const STORAGE_KEY = 'budget-app:budgets'

export function getBudgets(): Budget[] {
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
        return stored ? (JSON.parse(stored) as Budget[]) : []
    } catch {
        return []
    }
}

export function saveBudget(budget: Budget): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([budget, ...getBudgets()]))
}

export function getBudgetById(id: string): Budget | undefined {
    return getBudgets().find((budget) => budget.id === id)
}
