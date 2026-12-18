import { z } from 'zod'

export const UpdateTaskSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(1, 'El nombre de la tarea no puede estar vacío')
            .optional(),
        description: z.string().trim().optional(),
    })
    .refine(
        (data) => data.name !== undefined || data.description !== undefined,
        {
            error: 'Debes proporcionar al menos un campo para actualizar',
        }
    )

export type UpdateTaskFormData = z.infer<typeof UpdateTaskSchema>
