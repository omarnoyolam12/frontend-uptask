import { z } from 'zod'

export const UpdateProjectSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(1, 'El nombre del proyecto no puede estar vacío')
            .optional(),
        client: z
            .string()
            .trim()
            .min(1, 'El cliente no puede estar vacío')
            .optional(),
        description: z.string().trim().optional(),
        deadline: z.date().nullable().optional(),
    })
    .refine(
        (data) =>
            data.name !== undefined ||
            data.client !== undefined ||
            data.description !== undefined ||
            data.deadline !== undefined,
        {
            error: 'Debes proporcionar al menos un campo para actualizar',
        }
    )

export type UpdateProjectFormData = z.infer<typeof UpdateProjectSchema>
