import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, KeyRound, Loader2, Lock, ShieldCheck } from 'lucide-react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

import { useChangePassword } from '../hooks'
import {
    ChangePasswordSchema,
    type ChangePasswordFormData,
} from '../schemas/change-password.schema'

export const ChangePasswordForm = () => {
    const [showCurrent, setShowCurrent] = useState(false)
    const [showNew, setShowNew] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)

    const { mutate: changePassword, isPending } = useChangePassword()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ChangePasswordFormData>({
        resolver: zodResolver(ChangePasswordSchema),
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        },
    })

    const onSubmit = ({
        currentPassword,
        newPassword,
    }: ChangePasswordFormData) => {
        changePassword({ currentPassword, newPassword })
    }

    return (
        <section className="flex flex-col gap-6 rounded-xl border border-border/80 bg-card p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-3.5 border-b border-border/80 pb-5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <KeyRound className="size-5" />
                </div>
                <div>
                    <h3 className="text-base font-semibold text-foreground">
                        Cambiar contraseña
                    </h3>
                    <p className="text-xs text-muted-foreground">
                        Asegura tu cuenta con una clave robusta
                    </p>
                </div>
            </div>

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-5"
                noValidate
            >
                {/* Contraseña actual */}
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="current-password">
                        Contraseña actual{' '}
                        <span className="text-primary">*</span>
                    </Label>
                    <div className="relative flex items-center">
                        <Lock className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
                        <Input
                            id="current-password"
                            type={showCurrent ? 'text' : 'password'}
                            placeholder="Ingresa tu contraseña actual"
                            autoComplete="current-password"
                            aria-invalid={!!errors.currentPassword}
                            className="h-11 rounded-xl pr-10 pl-10"
                            {...register('currentPassword')}
                        />
                        <button
                            type="button"
                            aria-label="Mostrar u ocultar contraseña actual"
                            onClick={() => setShowCurrent((prev) => !prev)}
                            className="absolute right-2.5 flex cursor-pointer items-center justify-center rounded-lg p-1 text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {showCurrent ? (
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

                {/* Nueva contraseña */}
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="new-password">
                        Nueva contraseña <span className="text-primary">*</span>
                    </Label>
                    <div className="relative flex items-center">
                        <KeyRound className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
                        <Input
                            id="new-password"
                            type={showNew ? 'text' : 'password'}
                            placeholder="Mínimo 8 caracteres"
                            autoComplete="new-password"
                            aria-invalid={!!errors.newPassword}
                            className="h-11 rounded-xl pr-10 pl-10"
                            {...register('newPassword')}
                        />
                        <button
                            type="button"
                            aria-label="Mostrar u ocultar nueva contraseña"
                            onClick={() => setShowNew((prev) => !prev)}
                            className="absolute right-2.5 flex cursor-pointer items-center justify-center rounded-lg p-1 text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {showNew ? (
                                <EyeOff className="size-4" />
                            ) : (
                                <Eye className="size-4" />
                            )}
                        </button>
                    </div>
                    {errors.newPassword && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.newPassword.message}
                        </p>
                    )}
                </div>

                {/* Confirmar nueva contraseña */}
                <div className="flex flex-col gap-1.5">
                    <Label htmlFor="confirm-password">
                        Confirmar nueva contraseña{' '}
                        <span className="text-primary">*</span>
                    </Label>
                    <div className="relative flex items-center">
                        <ShieldCheck className="pointer-events-none absolute left-3.5 size-4 text-muted-foreground" />
                        <Input
                            id="confirm-password"
                            type={showConfirm ? 'text' : 'password'}
                            placeholder="Repite tu nueva contraseña"
                            autoComplete="new-password"
                            aria-invalid={!!errors.confirmPassword}
                            className="h-11 rounded-xl pr-10 pl-10"
                            {...register('confirmPassword')}
                        />
                        <button
                            type="button"
                            aria-label="Mostrar u ocultar confirmación de contraseña"
                            onClick={() => setShowConfirm((prev) => !prev)}
                            className="absolute right-2.5 flex cursor-pointer items-center justify-center rounded-lg p-1 text-muted-foreground transition-colors hover:text-foreground"
                        >
                            {showConfirm ? (
                                <EyeOff className="size-4" />
                            ) : (
                                <Eye className="size-4" />
                            )}
                        </button>
                    </div>
                    {errors.confirmPassword && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.confirmPassword.message}
                        </p>
                    )}
                </div>

                <div className="pt-2">
                    <Button
                        type="submit"
                        disabled={isPending}
                        className="h-11 w-full rounded-full px-7 shadow-md shadow-primary/20 sm:w-auto"
                    >
                        {isPending ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <KeyRound className="size-4" />
                        )}
                        <span>Actualizar contraseña</span>
                    </Button>
                </div>
            </form>
        </section>
    )
}
