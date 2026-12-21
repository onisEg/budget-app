import type { Budget, BudgetLine, Client, WebOptions } from '../types/budget'

export function createBudget(
    client: Client,
    lines: BudgetLine[],
    webOptions: WebOptions | null,
): Budget {
    return {
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        client,
        lines,
        webOptions,
        total: lines.reduce((sum, line) => sum + line.price, 0),
    }
}