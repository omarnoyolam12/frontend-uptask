import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Mail, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const LoginForm = () => {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <form
            className="flex flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
        >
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
                        name="email"
                        type="email"
                        placeholder="nombre@empresa.com"
                        autoComplete="email"
                        className="h-11 rounded-xl border-transparent bg-surface pr-4 pl-11 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface-low dark:focus-visible:bg-card"
                    />
                </div>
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
                    <a
                        href="#"
                        className="text-[13px] font-medium text-primary transition-colors hover:text-primary-container hover:underline"
                    >
                        ¿Olvidaste tu contraseña?
                    </a>
                </div>
                <div className="relative flex items-center">
                    <Lock className="pointer-events-none absolute left-3.5 size-5 text-muted-foreground" />
                    <Input
                        id="password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="current-password"
                        className="h-11 rounded-xl border-transparent bg-surface pr-11 pl-11 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface-low dark:focus-visible:bg-card"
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
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                size="lg"
                className="mt-1 h-11 w-full rounded-full text-base font-semibold shadow-md shadow-primary/20 transition-all duration-150 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99]"
            >
                <span>Iniciar sesión</span>
                <ArrowRight className="size-4.5" />
            </Button>
        </form>
    )
}
