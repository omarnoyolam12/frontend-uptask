import { describe, expect, it } from 'vitest'

import { RegisterSchema } from '@/modules/auth/schemas/register.schema'

const validPayload = {
    name: 'Camila Vega',
    username: 'Camila_Vega1',
    email: 'Camila@UpTask.app',
    password: 'Password123',
    confirmPassword: 'Password123',
}

describe('RegisterSchema', () => {
    it('validates and normalizes a valid registration payload', () => {
        const result = RegisterSchema.safeParse(validPayload)

        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.username).toBe('camila_vega1')
            expect(result.data.email).toBe('camila@uptask.app')
        }
    })

    it('fails when passwords do not match', () => {
        const result = RegisterSchema.safeParse({
            ...validPayload,
            confirmPassword: 'DifferentPassword123',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].path).toEqual(['confirmPassword'])
            expect(result.error.issues[0].message).toBe(
                'Las contraseñas no coinciden'
            )
        }
    })

    it('fails when password is shorter than 8 characters', () => {
        const result = RegisterSchema.safeParse({
            ...validPayload,
            password: 'short',
            confirmPassword: 'short',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'La contraseña debe tener al menos 8 caracteres'
            )
        }
    })

    it('fails when username contains invalid characters', () => {
        const result = RegisterSchema.safeParse({
            ...validPayload,
            username: 'camila-vega!',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'El nombre de usuario solo puede contener letras, números y guiones bajos'
            )
        }
    })
})
