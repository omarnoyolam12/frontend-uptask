import { describe, expect, it } from 'vitest'

import { UpdateProjectSchema } from '@/modules/projects/schemas/update-project.schema'

describe('UpdateProjectSchema', () => {
    it('validates when at least one field is provided', () => {
        const result = UpdateProjectSchema.safeParse({
            name: 'Nuevo nombre',
        })

        expect(result.success).toBe(true)
    })

    it('fails when no fields are provided', () => {
        const result = UpdateProjectSchema.safeParse({})

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'Debes proporcionar al menos un campo para actualizar'
            )
        }
    })

    it('fails when provided name is empty string', () => {
        const result = UpdateProjectSchema.safeParse({ name: '   ' })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'El nombre del proyecto no puede estar vacío'
            )
        }
    })
})
