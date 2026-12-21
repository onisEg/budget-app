import { useMemo, useState } from 'react'
import { SERVICES, WEB_PRICING } from '../config/services'
import type { ServiceId, WebOptions } from '../types/budget'
import { calculateServicePrice, calculateTotal } from '../utils/pricing'

const INITIAL_WEB_OPTIONS: WebOptions = {
    pages: WEB_PRICING.minPages,
    languages: WEB_PRICING.minLanguages,
}

export function useBudgetCalculator() {
    const [selectedIds, setSelectedIds] = useState<ServiceId[]>([])
    const [webOptions, setWebOptions] = useState<WebOptions>(INITIAL_WEB_OPTIONS)

    function toggleService(id: ServiceId) {
        setSelectedIds((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id],
        )
    }

    function updateWebOption(key: keyof WebOptions, value: number) {
        setWebOptions((current) => ({ ...current, [key]: value }))
    }

    const lines = useMemo(
        () =>
            SERVICES.filter((service) => selectedIds.includes(service.id)).map(
                (service) => ({
                    id: service.id,
                    name: service.name,
                    price: calculateServicePrice(service.id, webOptions),
                }),
            ),
        [selectedIds, webOptions],
    )

    const total = calculateTotal(selectedIds, webOptions)

    return { selectedIds, webOptions, lines, total, toggleService, updateWebOption }
}
