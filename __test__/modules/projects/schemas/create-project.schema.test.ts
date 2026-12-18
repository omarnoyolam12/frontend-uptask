import { describe, expect, it } from 'vitest'

import { CreateProjectSchema } from '@/modules/projects/schemas/create-project.schema'

describe('CreateProjectSchema', () => {
    it('validates and trims a valid project payload', () => {
        const result = CreateProjectSchema.safeParse({
            name: '  Rediseño Web  ',
            client: '  Estudio Norte ',
            description: '  Proyecto corporativo  ',
        })

        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.name).toBe('Rediseño Web')
            expect(result.data.client).toBe('Estudio Norte')
            expect(result.data.description).toBe('Proyecto corporativo')
        }
    })

    it('fails when name or client are empty', () => {
        const result = CreateProjectSchema.safeParse({
            name: '   ',
            client: '',
        })

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues.map((i) => i.message)).toEqual([
                'El nombre del proyecto es requerido',
                'El cliente es requerido',
            ])
        }
    })
})
