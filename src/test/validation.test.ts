import { describe, expect, it } from 'vitest'
import { validateClient } from '../utils/validation'

const VALID_CLIENT = {
    name: 'Ona Costa',
    phone: '666 666 666',
    email: 'ona.costa@gmail.com',
}

describe('Client validation', () => {
    it('returns no errors for valid details', () => {
        expect(validateClient(VALID_CLIENT)).toEqual({})
    })

    it.each([
        ['name', ''],
        ['phone', 'abc'],
        ['email', 'ona.costa'],
    ])('returns an error when %s is "%s"', (field, value) => {
        const errors = validateClient({ ...VALID_CLIENT, [field]: value })

        expect(errors).toHaveProperty(field)
    })
})