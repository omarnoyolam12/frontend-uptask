import { describe, expect, it } from 'vitest'

import { SearchUserSchema } from '@/modules/user/schemas/search-user.schema'

describe('SearchUserSchema', () => {
    it('validates and trims search query', () => {
        const result = SearchUserSchema.safeParse({ q: '  camila  ' })
        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.q).toBe('camila')
        }
    })

    it('fails when search query is blank', () => {
        const result = SearchUserSchema.safeParse({ q: '   ' })
        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0].message).toBe(
                'La búsqueda es requerida'
            )
        }
    })
})
