import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    IdCard,
    Mail,
    EyeOff,
    Eye,
    CheckCircle2,
    ArrowRight,
    Lock,
    AlertCircle,
    Loader2,
} from 'lucide-react'
import { useState } from 'react'

import { cn } from 'cn'
import { useRegister } from '../hooks/useRegister'

const STRENGTH_COLOR_CLASSES: Record<number, string> = {
    1: 'bg-destructive',
    2: 'bg-amber-500',
    3: 'bg-sky-500',
    4: 'bg-emerald-500',
}

export const RegisterForm = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const {
        register,
        errors,
        onSubmit,
        passwordStrength,
        isPending,
        errorMessage,
    } = useRegister()

    return (
        <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
            {errorMessage && (
                <div
                    role="alert"
                    className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                >
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{errorMessage}</span>
                </div>
            )}

            {/* Full Name Field */}
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                    <Label
                        htmlFor="name"
                        className="text-[13px] font-medium text-foreground"
                    >
                        Nombre completo
                    </Label>
                    <span className="text-[11px] font-normal text-muted-foreground">
                        Obligatorio
                    </span>
                </div>
                <div className="relative flex items-center">
                    <IdCard className="pointer-events-none absolute left-3.5 size-4.75 text-muted-foreground" />
                    <Input
                        id="name"
                        type="text"
                        placeholder="Ej. Camila Vega"
                        autoComplete="name"
                        aria-invalid={!!errors.name}
                        className="h-11 rounded-xl border-transparent bg-surface pr-3.5 pl-10 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                        {...register('name')}
                    />
                </div>
                {errors.name && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.name.message}
                    </p>
                )}
            </div>

            {/* Username Field */}
            <div className="flex flex-col gap-1.5">
                <Label
                    htmlFor="username"
                    className="text-[13px] font-medium text-foreground"
                >
                    Nombre de usuario
                </Label>
                <div className="relative flex items-center">
                    <span className="pointer-events-none absolute left-3.5 text-sm font-semibold text-muted-foreground select-none">
                        @
                    </span>
                    <Input
                        id="username"
                        type="text"
                        placeholder="camilavega"
                        autoComplete="username"
                        aria-invalid={!!errors.username}
                        className="h-11 rounded-xl border-transparent bg-surface pr-3.5 pl-9 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                        {...register('username')}
                    />
                </div>
                {errors.username && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.username.message}
                    </p>
                )}
            </div>

            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
                <Label
                    htmlFor="email"
                    className="text-[13px] font-medium text-foreground"
                >
                    Correo electrónico
                </Label>
                <div className="relative flex items-center">
                    <Mail className="pointer-events-none absolute left-3.5 size-4.75 text-muted-foreground" />
                    <Input
                        id="email"
                        type="email"
                        placeholder="camila@uptask.app"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        className="h-11 rounded-xl border-transparent bg-surface pr-3.5 pl-10 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                        {...register('email')}
                    />
                </div>
                {errors.email && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.email.message}
                    </p>
                )}
            </div>

            {/* Password Field */}
            <div className="flex flex-col gap-1.5">
                <Label
                    htmlFor="password"
                    className="text-[13px] font-medium text-foreground"
                >
                    Contraseña
                </Label>
                <div className="relative flex items-center">
                    <Lock className="pointer-events-none absolute left-3.5 size-4.75 text-muted-foreground" />
                    <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        aria-invalid={!!errors.password}
                        className="h-11 rounded-xl border-transparent bg-surface pr-11 pl-10 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                        {...register('password')}
                    />
                    <button
                        type="button"
                        aria-label="Alternar visibilidad de contraseña"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-2 flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-surface-container hover:text-foreground"
                    >
                        {showPassword ? (
                            <EyeOff className="size-4.75" />
                        ) : (
                            <Eye className="size-4.75" />
                        )}
                    </button>
                </div>
                {errors.password && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.password.message}
                    </p>
                )}

                {/* Password Strength Bar */}
                <div
                    aria-hidden="true"
                    className="grid w-full grid-cols-4 gap-1.5 pt-1"
                >
                    {[1, 2, 3, 4].map((level) => (
                        <div
                            key={level}
                            className={cn(
                                'h-1 rounded-full transition-colors duration-300',
                                passwordStrength >= level
                                    ? STRENGTH_COLOR_CLASSES[passwordStrength]
                                    : 'bg-surface-highest'
                            )}
                        />
                    ))}
                </div>

                <div className="flex items-center gap-1.5 px-0.5 text-muted-foreground">
                    <CheckCircle2 className="size-3.5 shrink-0" />
                    <p className="text-[11px] leading-3.5 font-medium">
                        Mínimo 8 caracteres, incluyendo una letra mayúscula y un
                        número.
                    </p>
                </div>
            </div>

            {/* Confirm Password Field */}
            <div className="flex flex-col gap-1.5">
                <Label
                    htmlFor="confirmPassword"
                    className="text-[13px] font-medium text-foreground"
                >
                    Confirmar contraseña
                </Label>
                <div className="relative flex items-center">
                    <Lock className="pointer-events-none absolute left-3.5 size-4.75 text-muted-foreground" />
                    <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        aria-invalid={!!errors.confirmPassword}
                        className="h-11 rounded-xl border-transparent bg-surface pr-11 pl-10 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                        {...register('confirmPassword')}
                    />
                    <button
                        type="button"
                        aria-label="Alternar visibilidad de confirmación de contraseña"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        className="absolute right-2 flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-surface-container hover:text-foreground"
                    >
                        {showConfirmPassword ? (
                            <EyeOff className="size-4.75" />
                        ) : (
                            <Eye className="size-4.75" />
                        )}
                    </button>
                </div>
                {errors.confirmPassword && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.confirmPassword.message}
                    </p>
                )}
            </div>

            {/* Submit Button */}
            <div className="pt-2">
                <Button
                    type="submit"
                    disabled={isPending}
                    className="h-12 w-full rounded-xl text-base font-semibold shadow-md shadow-primary/25 transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99]"
                >
                    {isPending ? (
                        <>
                            <Loader2 className="size-5 animate-spin" />
                            <span>Creando cuenta...</span>
                        </>
                    ) : (
                        <>
                            <span>Crear cuenta</span>
                            <ArrowRight className="size-5" />
                        </>
                    )}
                </Button>
            </div>
        </form>
    )
}
