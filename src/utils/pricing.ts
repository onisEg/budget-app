import { SERVICES, WEB_PRICING } from '../config/services'
import type { ServiceId, WebOptions } from '../types/budget'

export function calculateWebExtras({ pages, languages }: WebOptions): number {
    return (
        pages * WEB_PRICING.pricePerPage + languages * WEB_PRICING.pricePerLanguage
    )
}

export function calculateServicePrice(
    id: ServiceId,
    webOptions: WebOptions,
): number {
    const service = SERVICES.find((item) => item.id === id)
    if (!service) {
        throw new Error(`Unknown service: ${id}`)
    }
    return id === 'web'
        ? service.price + calculateWebExtras(webOptions)
        : service.price
}

export function calculateTotal(
    selectedIds: ServiceId[],
    webOptions: WebOptions,
): number {
    return selectedIds.reduce(
        (total, id) => total + calculateServicePrice(id, webOptions),
        0,
    )
}
