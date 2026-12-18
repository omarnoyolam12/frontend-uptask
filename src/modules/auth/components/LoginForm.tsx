import { useState } from 'react'
import { Link } from 'react-router'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
    Mail,
    Lock,
    ArrowRight,
    Eye,
    EyeOff,
    AlertCircle,
    Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

import { useLogin } from '../hooks/useLogin'

export const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false)

    const { register, errors, onSubmit, isPending, errorMessage } = useLogin()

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

            {/* Email Field */}
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                    <Label
                        htmlFor="email"
                        className="text-[13px] font-medium text-foreground"
                    >
                        Correo electrónico
                    </Label>
                    <span className="text-[11px] font-normal text-muted-foreground">
                        Corporativo
                    </span>
                </div>
                <div className="relative flex items-center">
                    <Mail className="pointer-events-none absolute left-3.5 size-5 text-muted-foreground" />
                    <Input
                        id="email"
                        type="email"
                        placeholder="nombre@empresa.com"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        className="h-11 rounded-xl border-transparent bg-surface pr-4 pl-11 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface-low dark:focus-visible:bg-card"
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
                <div className="flex items-center justify-between">
                    <Label
                        htmlFor="password"
                        className="text-[13px] font-medium text-foreground"
                    >
                        Contraseña
                    </Label>
                    <Link
                        to="/auth/forgot-password"
                        className="text-[13px] font-medium text-primary transition-colors hover:text-primary-container hover:underline"
                    >
                        ¿Olvidaste tu contraseña?
                    </Link>
                </div>
                <div className="relative flex items-center">
                    <Lock className="pointer-events-none absolute left-3.5 size-5 text-muted-foreground" />
                    <Input
                        id="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        aria-invalid={!!errors.password}
                        className="h-11 rounded-xl border-transparent bg-surface pr-11 pl-11 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface-low dark:focus-visible:bg-card"
                        {...register('password')}
                    />
                    <button
                        type="button"
                        aria-label="Mostrar u ocultar contraseña"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-2 flex cursor-pointer items-center justify-center rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-surface-container hover:text-foreground"
                    >
                        {showPassword ? (
                            <Eye className="size-5" />
                        ) : (
                            <EyeOff className="size-5" />
                        )}
                    </button>
                </div>
                {errors.password && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.password.message}
                    </p>
                )}
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                size="lg"
                disabled={isPending}
                className="mt-1 h-11 w-full rounded-full text-base font-semibold shadow-md shadow-primary/20 transition-all duration-150 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99]"
            >
                {isPending ? (
                    <>
                        <Loader2 className="size-4.5 animate-spin" />
                        <span>Iniciando sesión...</span>
                    </>
                ) : (
                    <>
                        <span>Iniciar sesión</span>
                        <ArrowRight className="size-4.5" />
                    </>
                )}
            </Button>
        </form>
    )
}
