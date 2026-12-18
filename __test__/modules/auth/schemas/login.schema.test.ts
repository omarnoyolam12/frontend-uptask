import { describe, expect, it } from 'vitest'

import { LoginSchema } from '@/modules/auth/schemas/login.schema'

describe('LoginSchema', () => {
    it('validates and normalizes valid credentials', () => {
        const result = LoginSchema.safeParse({
            email: 'USER@Example.COM',
            password: 'secret123',
        })

        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.email).toBe('user@example.com')
            expect(result.data.password).toBe('secret123')
        }
    })

    it('fails when email is invalid', () => {
        const result = LoginSchema.safeParse({
            email: 'not-an-email',
            password: 'secret123',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'El email no tiene un formato válido'
            )
        }
    })

    it('fails when password is empty', () => {
        const result = LoginSchema.safeParse({
            email: 'user@example.com',
            password: '',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'La contraseña es requerida'
            )
        }
    })
})
