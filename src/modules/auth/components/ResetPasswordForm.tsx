import { useState } from 'react'
import { Link } from 'react-router'
import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { AlertCircle, Eye, EyeOff, Loader2, Lock } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSlot,
} from '@/components/ui/input-otp'
import { Label } from '@/components/ui/label'
import { useResetPassword } from '../hooks/useResetPassword'

const OTP_LENGTH = 6
const OTP_INDICES = Array.from({ length: OTP_LENGTH }, (_, i) => i)

export const ResetPasswordForm = () => {
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const {
        register,
        code,
        setValue,
        errors,
        onSubmit,
        hasEmail,
        isPending,
        errorMessage,
    } = useResetPassword()

    return (
        <form className="flex flex-col gap-5" onSubmit={onSubmit} noValidate>
            {!hasEmail && (
                <div
                    role="alert"
                    className="flex flex-col gap-1 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs font-medium text-amber-700 dark:text-amber-300"
                >
                    <span>
                        No se detectó un correo electrónico para restablecer la
                        contraseña.
                    </span>
                    <Link
                        to="/auth/forgot-password"
                        className="font-semibold underline hover:opacity-80"
                    >
                        Solicitar código primero
                    </Link>
                </div>
            )}

            {errorMessage && (
                <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                >
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{errorMessage}</span>
                </div>
            )}

            {/* OTP Verification Code Field */}
            <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                    <Label className="text-[13px] font-medium text-foreground">
                        Código de verificación
                    </Label>
                    <Link
                        to="/auth/forgot-password"
                        className="text-xs font-semibold text-primary transition-colors hover:text-primary-container hover:underline"
                    >
                        Solicitar nuevo código
                    </Link>
                </div>

                <InputOTP
                    maxLength={OTP_LENGTH}
                    pattern={REGEXP_ONLY_DIGITS}
                    value={code}
                    onChange={(nextCode) =>
                        setValue('code', nextCode, {
                            shouldDirty: true,
                            shouldValidate: Boolean(errors.code),
                        })
                    }
                    disabled={isPending || !hasEmail}
                    aria-label="Código de verificación"
                    aria-invalid={!!errors.code}
                    containerClassName="justify-center"
                >
                    <InputOTPGroup className="gap-2 sm:gap-2.5">
                        {OTP_INDICES.map((index) => (
                            <InputOTPSlot
                                key={index}
                                index={index}
                                aria-invalid={!!errors.code}
                                className="h-12 w-11 rounded-xl border-transparent bg-surface-low text-xl font-bold text-foreground shadow-sm first:rounded-l-xl first:border-l-0 last:rounded-r-xl data-[active=true]:border-transparent data-[active=true]:bg-card data-[active=true]:ring-2 data-[active=true]:ring-primary/40 sm:h-14 sm:w-12 dark:bg-surface-low dark:data-[active=true]:bg-card"
                            />
                        ))}
                    </InputOTPGroup>
                </InputOTP>

                {errors.code && (
                    <p className="flex items-center gap-1 text-xs font-medium text-destructive">
                        <AlertCircle className="size-3.5 shrink-0" />
                        <span>{errors.code.message}</span>
                    </p>
                )}
            </div>

            {/* New Password Field */}
            <div className="flex flex-col gap-1.5">
                <Label
                    htmlFor="newPassword"
                    className="text-[13px] font-medium text-foreground"
                >
                    Nueva contraseña
                </Label>
                <div className="relative flex items-center">
                    <Lock className="pointer-events-none absolute left-3.5 size-5 text-muted-foreground" />
                    <Input
                        id="newPassword"
                        type={showNewPassword ? 'text' : 'password'}
                        placeholder="Mínimo 8 caracteres"
                        autoComplete="new-password"
                        disabled={isPending || !hasEmail}
                        aria-invalid={!!errors.newPassword}
                        className="h-11 rounded-xl border-transparent bg-surface pr-11 pl-11 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface-low dark:focus-visible:bg-card"
                        {...register('newPassword')}
                    />
                    <button
                        type="button"
                        aria-label="Mostrar u ocultar nueva contraseña"
                        onClick={() => setShowNewPassword((prev) => !prev)}
                        className="absolute right-2 flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-surface-container hover:text-foreground"
                    >
                        {showNewPassword ? (
                            <Eye className="size-5" />
                        ) : (
                            <EyeOff className="size-5" />
                        )}
                    </button>
                </div>
                {errors.newPassword && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.newPassword.message}
                    </p>
                )}
            </div>

            {/* Confirm New Password Field */}
            <div className="flex flex-col gap-1.5">
                <Label
                    htmlFor="confirmNewPassword"
                    className="text-[13px] font-medium text-foreground"
                >
                    Confirmar nueva contraseña
                </Label>
                <div className="relative flex items-center">
                    <Lock className="pointer-events-none absolute left-3.5 size-5 text-muted-foreground" />
                    <Input
                        id="confirmNewPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Repite tu nueva contraseña"
                        autoComplete="new-password"
                        disabled={isPending || !hasEmail}
                        aria-invalid={!!errors.confirmNewPassword}
                        className="h-11 rounded-xl border-transparent bg-surface pr-11 pl-11 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface-low dark:focus-visible:bg-card"
                        {...register('confirmNewPassword')}
                    />
                    <button
                        type="button"
                        aria-label="Mostrar u ocultar confirmación de contraseña"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute right-2 flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-surface-container hover:text-foreground"
                    >
                        {showConfirmPassword ? (
                            <Eye className="size-5" />
                        ) : (
                            <EyeOff className="size-5" />
                        )}
                    </button>
                </div>
                {errors.confirmNewPassword && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.confirmNewPassword.message}
                    </p>
                )}
            </div>

            <Button
                type="submit"
                size="lg"
                disabled={isPending || !hasEmail}
                className="h-11 w-full rounded-full text-base font-semibold shadow-md shadow-primary/20 transition-all duration-150 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99]"
            >
                {isPending ? (
                    <>
                        <Loader2 className="size-4.5 animate-spin" />
                        <span>Actualizando contraseña...</span>
                    </>
                ) : (
                    <span>Actualizar contraseña</span>
                )}
            </Button>
        </form>
    )
}
