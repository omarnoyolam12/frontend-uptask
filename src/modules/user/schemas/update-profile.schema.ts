import { z } from 'zod'

export const createUpdateProfileSchema = (currentEmail?: string) =>
    z
        .object({
            name: z
                .string()
                .trim()
                .min(2, 'El nombre debe tener al menos 2 caracteres')
                .max(80, 'El nombre no puede exceder los 80 caracteres')
                .optional(),
            username: z
                .string()
                .trim()
                .toLowerCase()
                .min(3, 'El nombre de usuario debe tener al menos 3 caracteres')
                .max(
                    20,
                    'El nombre de usuario no puede exceder los 20 caracteres'
                )
                .regex(
                    /^[a-z0-9_]+$/,
                    'El nombre de usuario solo puede contener letras, números y guiones bajos'
                )
                .optional(),
            email: z
                .email('El email no tiene un formato válido')
                .trim()
                .toLowerCase()
                .optional(),
            currentPassword: z.string().optional(),
        })
        .superRefine((data, ctx) => {
            const normalizedCurrentEmail = currentEmail?.trim().toLowerCase()
            const emailChanged =
                data.email !== undefined &&
                (normalizedCurrentEmail === undefined ||
                    data.email !== normalizedCurrentEmail)

            if (
                emailChanged &&
                (!data.currentPassword ||
                    data.currentPassword.trim().length === 0)
            ) {
                ctx.addIssue({
                    code: 'custom',
                    message:
                        'La contraseña actual es obligatoria para cambiar el email',
                    path: ['currentPassword'],
                })
            }
        })

export const UpdateProfileSchema = createUpdateProfileSchema()

export type UpdateProfileFormData = z.infer<typeof UpdateProfileSchema>
