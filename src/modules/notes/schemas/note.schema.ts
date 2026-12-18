import { z } from 'zod'

export const NoteSchema = z.object({
    content: z
        .string({ error: 'El contenido de la nota es requerido' })
        .trim()
        .min(1, 'El contenido de la nota no puede estar vacío'),
})

export type NoteFormData = z.infer<typeof NoteSchema>
