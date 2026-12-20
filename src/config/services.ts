import type { Service } from '../types/budget'
import data from './services.json'

export const CURRENCY = data.currency
export const SERVICES = data.services as Service[]
export const WEB_PRICING = data.webPricing

