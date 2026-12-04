import { describe, expect, it } from 'vitest'

import { DeleteProjectSchema } from '@/modules/projects/schemas/delete-project.schema'

describe('DeleteProjectSchema', () => {
    it('validates when password is provided', () => {
        const result = DeleteProjectSchema.safeParse({ password: 'secret' })
        expect(result.success).toBe(true)
    })

    it('fails when password is empty', () => {
        const result = DeleteProjectSchema.safeParse({ password: '' })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'La contraseña es requerida'
            )
        }
    })
})
