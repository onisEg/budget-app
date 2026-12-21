import { beforeEach, describe, expect, it } from 'vitest'
import { getBudgetById, getBudgets, saveBudget, STORAGE_KEY } from '../services/budgetStorage'
import type { BudgetLine } from '../types/budget'
import { createBudget } from '../utils/createBudget'

const CLIENT = { name: 'Ona Costa', phone: '666 666 666', email: 'ona.costa@gmail.com' }
const LINES: BudgetLine[] = [
    { id: 'seo', name: 'SEO', price: 300 },
    { id: 'web', name: 'Web', price: 620 },
]

describe('Budget creation and storage', () => {
    beforeEach(() => {
        localStorage.clear()
    })

    it('creates a budget with a unique id and the total of its lines', () => {
        const first = createBudget(CLIENT, LINES, null)
        const second = createBudget(CLIENT, LINES, null)

        expect(first.total).toBe(920)
        expect(first.id).not.toBe(second.id)
    })

    it('returns an empty list when nothing is saved', () => {
        expect(getBudgets()).toEqual([])
    })

    it('saves budgets with the newest first', () => {
        const first = createBudget(CLIENT, LINES, null)
        const second = createBudget(CLIENT, LINES, null)

        saveBudget(first)
        saveBudget(second)

        expect(getBudgets().map((budget) => budget.id)).toEqual([second.id, first.id])
    })

    it('finds a saved budget by its id', () => {
        const budget = createBudget(CLIENT, LINES, null)
        saveBudget(budget)

        expect(getBudgetById(budget.id)?.client.name).toBe('Ona Costa')
    })

    it('returns an empty list when the stored data is damaged', () => {
        localStorage.setItem(STORAGE_KEY, 'hello')

        expect(getBudgets()).toEqual([])
    })
})