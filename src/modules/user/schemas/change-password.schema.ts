import { z } from 'zod'

export const ChangePasswordSchema = z
    .object({
        currentPassword: z
            .string({ error: 'La contraseña actual es requerida' })
            .min(1, 'La contraseña actual es requerida'),
        newPassword: z
            .string({ error: 'La nueva contraseña es requerida' })
            .min(8, 'La nueva contraseña debe tener al menos 8 caracteres'),
        confirmPassword: z
            .string({ error: 'La confirmación de contraseña es requerida' })
            .min(1, 'Debes confirmar tu nueva contraseña'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        error: 'Las contraseñas no coinciden',
        path: ['confirmPassword'],
    })

export type ChangePasswordFormData = z.infer<typeof ChangePasswordSchema>
