import { z } from 'zod'

export const AVATAR_ALLOWED_TYPES = [
    'image/jpeg',
    'image/png',
    'image/webp',
] as const

export const AVATAR_MAX_SIZE_BYTES = 2 * 1024 * 1024

export const AvatarFileSchema = z
    .instanceof(File, { error: 'Debes seleccionar una imagen' })
    .refine(
        (file) =>
            (AVATAR_ALLOWED_TYPES as readonly string[]).includes(file.type),
        'La imagen debe ser de tipo JPEG, PNG o WebP'
    )
    .refine(
        (file) => file.size <= AVATAR_MAX_SIZE_BYTES,
        'La imagen no puede superar los 2 MB'
    )

export const AvatarSchema = z.object({
    file: AvatarFileSchema,
})

export type AvatarFormData = z.infer<typeof AvatarSchema>
