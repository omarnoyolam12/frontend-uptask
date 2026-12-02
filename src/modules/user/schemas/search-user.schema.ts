import { z } from 'zod'

export const SearchUserSchema = z.object({
    q: z
        .string({ error: 'La búsqueda es requerida' })
        .trim()
        .min(1, 'La búsqueda es requerida'),
})

export type SearchUserFormData = z.infer<typeof SearchUserSchema>
