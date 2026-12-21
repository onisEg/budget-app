export type ServiceId = 'seo' | 'ads' | 'web'

export interface Service {
    id: ServiceId
    name: string
    description: string
    price: number
}

export interface WebOptions {
    pages: number
    languages: number
}
export interface Client {
    name: string
    phone: string
    email: string
}

export interface BudgetLine {
    id: ServiceId
    name: string
    price: number
}

export interface Budget {
    id: string
    createdAt: string
    client: Client
    lines: BudgetLine[]
    webOptions: WebOptions | null
    total: number
}