import { useEffect, useMemo, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    Eye,
    EyeOff,
    Info,
    Loader2,
    Lock,
    Mail,
    Save,
    User as UserIcon,
    UserCog,
} from 'lucide-react'
import { useForm, useWatch } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { useUpdateProfile } from '../hooks'
import type { User } from '../interfaces/user.interface'
import {
    createUpdateProfileSchema,
    type UpdateProfileFormData,
} from '../schemas/update-profile.schema'

interface ProfileFormProps {
    user: User
}

export const ProfileForm = ({ user }: ProfileFormProps) => {
    const [showPassword, setShowPassword] = useState(false)
    const { mutate: updateProfile, isPending } = useUpdateProfile()

    const schema = useMemo(
        () => createUpdateProfileSchema(user.email),
        [user.email]
    )

    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm<UpdateProfileFormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: user.name,
            username: user.username,
            email: user.email,
            currentPassword: '',
        },
    })

    useEffect(() => {
        reset({
            name: user.name,
            username: user.username,
            email: user.email,
            currentPassword: '',
        })
    }, [user.name, user.username, user.email, reset])

    const watchedEmail = useWatch({ control, name: 'email' })
    const emailChanged =
        (watchedEmail ?? '').trim().toLowerCase() !==
        user.email.trim().toLowerCase()

    const onSubmit = (data: UpdateProfileFormData) => {
        const payload: UpdateProfileFormData = {
            name: data.name,
            username: data.username,
            ...(emailChanged && {
                email: data.email,
                currentPassword: data.currentPassword,
            }),
        }
        updateProfile(payload, {
            onSuccess: () => setShowPassword(false),
        })
    }

    return (
        <section className="flex flex-col gap-6 rounded-xl border border-border/80 bg-card p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-3.5 border-b border-border/80 pb-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <UserCog className="size-5" />
                </div>
                <div>
                    <h3 className="text-base font-semibold text-foreground">
                        Mis datos
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        Actualiza tu información pública y de contacto
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5"
                noValidate
            >
                {/* Nombre completo */}
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="profile-name">
                        Nombre completo <span className="text-primary">*</span>
                    </Label>
                    <div className="relative flex items-center">
                        <UserIcon className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
                        <Input
                            id="profile-name"
                            type="text"
                            placeholder="Tu nombre completo"
                            aria-invalid={!!errors.name}
                            className="h-11 rounded-xl pl-10"
                            {...register('name')}
                        />
                    </div>
                    {errors.name && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                {/* Nombre de usuario */}
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="profile-username">
                        Nombre de usuario{' '}
                        <span className="text-primary">*</span>
                    </Label>
                    <div className="relative flex items-center">
                        <span className="pointer-events-none absolute left-3.5 font-semibold text-muted-foreground select-none">
                            @
                        </span>
                        <Input
                            id="profile-username"
                            type="text"
                            placeholder="usuario"
                            aria-invalid={!!errors.username}
                            className="h-11 rounded-xl pl-9"
                            {...register('username')}
                        />
                    </div>
                    {errors.username && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.username.message}
                        </p>
                    )}
                </div>

                {/* Correo electrónico */}
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="profile-email">
                        Correo electrónico{' '}
                        <span className="text-primary">*</span>
                    </Label>
                    <div className="relative flex items-center">
                        <Mail className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
                        <Input
                            id="profile-email"
                            type="email"
                            placeholder="nombre@empresa.com"
                            aria-invalid={!!errors.email}
                            className="h-11 rounded-xl pl-10"
                            {...register('email')}
                        />
                    </div>
                    {errors.email && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                {/* Nota informativa */}
                <div className="flex items-start gap-3 rounded-xl border border-border/80 bg-surface-low p-3.5 text-muted-foreground">
                    <Info className="mt-0.5 size-4 shrink-0 text-primary" />
                    <p className="text-xs leading-relaxed">
                        <strong className="font-semibold text-foreground">
                            Nota:
                        </strong>{' '}
                        Para cambiar el correo electrónico se requerirá
                        confirmación con tu contraseña actual.
                    </p>
                </div>

                {/* Contraseña actual (solo si cambia el email) */}
                {emailChanged && (
                    <div className="flex flex-col gap-1.5">
                        <Label htmlFor="profile-current-password">
                            Contraseña actual{' '}
                            <span className="text-primary">*</span>
                        </Label>
                        <div className="relative flex items-center">
                            <Lock className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
                            <Input
                                id="profile-current-password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Ingresa tu contraseña actual"
                                autoComplete="current-password"
                                aria-invalid={!!errors.currentPassword}
                                className="h-11 rounded-xl pr-10 pl-10"
                                {...register('currentPassword')}
                            />
                            <button
                                type="button"
                                aria-label="Mostrar u ocultar contraseña"
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-2.5 flex cursor-pointer items-center justify-center rounded-lg p-1 text-muted-foreground transition-colors hover:text-foreground"
                            >
                                {showPassword ? (
                                    <EyeOff className="size-4" />
                                ) : (
                                    <Eye className="size-4" />
                                )}
                            </button>
                        </div>
                        {errors.currentPassword && (
                            <p className="text-xs font-medium text-destructive">
                                {errors.currentPassword.message}
                            </p>
                        )}
                    </div>
                )}

                <div className="pt-2">
                    <Button
                        type="submit"
                        disabled={isPending}
                        className="h-11 w-full rounded-full px-7 shadow-md shadow-primary/20 sm:w-auto"
                    >
                        {isPending ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <Save className="size-4" />
                        )}
                        <span>Guardar cambios</span>
                    </Button>
                </div>
            </form>
        </section>
    )
}
