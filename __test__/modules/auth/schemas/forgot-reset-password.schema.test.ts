import { describe, expect, it } from 'vitest'

import { ForgotPasswordSchema } from '@/modules/auth/schemas/forgot-password.schema'
import { ResetPasswordSchema } from '@/modules/auth/schemas/reset-password.schema'

describe('ForgotPasswordSchema', () => {
    it('acepta un correo válido y lo convierte a minúsculas', () => {
        const result = ForgotPasswordSchema.safeParse({
            email: 'Usuario@Empresa.COM',
        })

        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.email).toBe('usuario@empresa.com')
        }
    })

    it('rechaza un correo con formato inválido', () => {
        const result = ForgotPasswordSchema.safeParse({
            email: 'correo-invalido',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0]?.message).toBe(
                'El email no tiene un formato válido'
            )
        }
    })
})

describe('ResetPasswordSchema', () => {
    it('acepta un código de 6 dígitos y contraseñas válidas que coinciden', () => {
        const result = ResetPasswordSchema.safeParse({
            code: ' 123456 ',
            newPassword: 'Password123',
            confirmNewPassword: 'Password123',
        })

        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.code).toBe('123456')
        }
    })

    it('rechaza un código que no tiene exactamente 6 dígitos numéricos', () => {
        const result = ResetPasswordSchema.safeParse({
            code: '12345',
            newPassword: 'Password123',
            confirmNewPassword: 'Password123',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0]?.message).toBe(
                'El código debe tener exactamente 6 dígitos'
            )
        }
    })

    it('rechaza una contraseña menor a 8 caracteres', () => {
        const result = ResetPasswordSchema.safeParse({
            code: '123456',
            newPassword: 'short',
            confirmNewPassword: 'short',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0]?.message).toBe(
                'La nueva contraseña debe tener al menos 8 caracteres'
            )
        }
    })

    it('rechaza cuando las contraseñas no coinciden', () => {
        const result = ResetPasswordSchema.safeParse({
            code: '123456',
            newPassword: 'Password123',
            confirmNewPassword: 'Password456',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            const issue = result.error.issues[0]
            expect(issue?.message).toBe('Las contraseñas no coinciden')
            expect(issue?.path).toEqual(['confirmNewPassword'])
        }
    })
})
