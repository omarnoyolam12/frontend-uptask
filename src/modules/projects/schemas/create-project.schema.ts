import { z } from 'zod'

export const CreateProjectSchema = z.object({
    name: z
        .string({ error: 'El nombre del proyecto es requerido' })
        .trim()
        .min(1, 'El nombre del proyecto es requerido'),
    client: z
        .string({ error: 'El cliente es requerido' })
        .trim()
        .min(1, 'El cliente es requerido'),
    description: z.string().trim().optional(),
    deadline: z.date().nullable().optional(),
})

export type CreateProjectFormData = z.infer<typeof CreateProjectSchema>
