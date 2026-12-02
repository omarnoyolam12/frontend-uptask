import { z } from 'zod'

export const DeleteProjectSchema = z.object({
    password: z
        .string({ error: 'La contraseña es requerida' })
        .min(1, 'La contraseña es requerida'),
})

export type DeleteProjectFormData = z.infer<typeof DeleteProjectSchema>
