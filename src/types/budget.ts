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