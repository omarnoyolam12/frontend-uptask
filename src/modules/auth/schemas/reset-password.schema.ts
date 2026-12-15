import { z } from 'zod'

export const ResetPasswordSchema = z
    .object({
        code: z
            .string({ error: 'El código es requerido' })
            .trim()
            .regex(/^\d{6}$/, 'El código debe tener exactamente 6 dígitos'),
        newPassword: z
            .string({ error: 'La nueva contraseña es requerida' })
            .min(8, 'La nueva contraseña debe tener al menos 8 caracteres'),
        confirmNewPassword: z
            .string({ error: 'La confirmación de contraseña es requerida' })
            .min(1, 'Debes confirmar tu nueva contraseña'),
    })
    .refine((data) => data.newPassword === data.confirmNewPassword, {
        error: 'Las contraseñas no coinciden',
        path: ['confirmNewPassword'],
    })

export type ResetPasswordFormData = z.infer<typeof ResetPasswordSchema>
