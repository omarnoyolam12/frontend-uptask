import { describe, expect, it } from 'vitest'

import { ConfirmAccountSchema } from '@/modules/auth/schemas/confirm-account.schema'

describe('ConfirmAccountSchema', () => {
    it('validates a 6-digit numeric code and email', () => {
        const result = ConfirmAccountSchema.safeParse({
            email: 'USER@UpTask.app',
            code: '123456',
        })

        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.email).toBe('user@uptask.app')
            expect(result.data.code).toBe('123456')
        }
    })

    it('fails when code is not 6 digits', () => {
        const result = ConfirmAccountSchema.safeParse({
            email: 'user@uptask.app',
            code: '12345',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'El código debe tener exactamente 6 dígitos'
            )
        }
    })

    it('fails when code contains letters', () => {
        const result = ConfirmAccountSchema.safeParse({
            email: 'user@uptask.app',
            code: '12ab56',
        })

        expect(result.success).toBe(false)
    })
})
