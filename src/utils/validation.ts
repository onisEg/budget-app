import texts from '../config/texts.json'
import type { Client } from '../types/budget'

export interface ClientErrors {
    name?: string
    phone?: string
    email?: string
}

const MIN_PHONE_DIGITS = 9
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateClient(client: Client): ClientErrors {
    const errors: ClientErrors = {}

    if (client.name.trim() === '') {
        errors.name = texts.form.errors.nameRequired
    }

    const phoneDigits = client.phone.replace(/\D/g, '')
    if (phoneDigits.length < MIN_PHONE_DIGITS) {
        errors.phone = texts.form.errors.phoneInvalid
    }

    if (!EMAIL_PATTERN.test(client.email.trim())) {
        errors.email = texts.form.errors.emailInvalid
    }

    return errors
}