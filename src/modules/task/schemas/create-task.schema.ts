import { z } from 'zod'

export const CreateTaskSchema = z.object({
    name: z
        .string({ error: 'El nombre de la tarea es requerido' })
        .trim()
        .min(1, 'El nombre de la tarea es requerido'),
    description: z.string().trim().optional(),
})

export type CreateTaskFormData = z.infer<typeof CreateTaskSchema>
