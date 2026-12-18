import { describe, expect, it } from 'vitest'

import { NoteSchema } from '@/modules/notes/schemas/note.schema'

describe('NoteSchema', () => {
    it('validates and trims valid content', () => {
        const result = NoteSchema.safeParse({
            content: '  Nota de prueba con espacios  ',
        })

        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.content).toBe('Nota de prueba con espacios')
        }
    })

    it('preserves internal line breaks while trimming outer whitespace', () => {
        const result = NoteSchema.safeParse({
            content: '  Primera línea\nSegunda línea  ',
        })

        expect(result.success).toBe(true)
        if (result.success) {
            expect(result.data.content).toBe('Primera línea\nSegunda línea')
        }
    })

    it('fails when content is empty or whitespace only', () => {
        const emptyResult = NoteSchema.safeParse({ content: '' })
        const spacesResult = NoteSchema.safeParse({ content: '   \n\t  ' })

        expect(emptyResult.success).toBe(false)
        expect(spacesResult.success).toBe(false)
        if (!emptyResult.success) {
            expect(emptyResult.error.issues[0]?.message).toBe(
                'El contenido de la nota no puede estar vacío'
            )
        }
    })

    it('fails when content is missing', () => {
        const result = NoteSchema.safeParse({})

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues[0]?.message).toBe(
                'El contenido de la nota es requerido'
            )
        }
    })
})
