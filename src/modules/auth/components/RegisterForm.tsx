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
} from 'lucide-react'
import { useState } from 'react'

export const RegisterForm = () => {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <form
            className="flex flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
        >
            {/* Full Name Field */}
            <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                    <Label
                        htmlFor="fullName"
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
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Ej. Camila Vega"
                        autoComplete="name"
                        className="h-11 rounded-xl border-transparent bg-surface pr-3.5 pl-10 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                    />
                </div>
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
                        name="username"
                        type="text"
                        placeholder="camilavega"
                        autoComplete="username"
                        className="h-11 rounded-xl border-transparent bg-surface pr-3.5 pl-9 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                    />
                </div>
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
                        name="email"
                        type="email"
                        placeholder="camila@uptask.app"
                        autoComplete="email"
                        className="h-11 rounded-xl border-transparent bg-surface pr-3.5 pl-10 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                    />
                </div>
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
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        className="h-11 rounded-xl border-transparent bg-surface pr-11 pl-10 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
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

                {/* Password Strength Bar Placeholder */}
                <div
                    aria-hidden="true"
                    className="grid w-full grid-cols-4 gap-1.5 pt-1"
                >
                    <div className="h-1 rounded-full bg-surface-highest" />
                    <div className="h-1 rounded-full bg-surface-highest" />
                    <div className="h-1 rounded-full bg-surface-highest" />
                    <div className="h-1 rounded-full bg-surface-highest" />
                </div>

                <div className="flex items-center gap-1.5 px-0.5 text-muted-foreground">
                    <CheckCircle2 className="size-3.5 shrink-0" />
                    <p className="text-[11px] leading-3.5 font-medium">
                        Mínimo 8 caracteres, incluyendo una letra mayúscula y un
                        número.
                    </p>
                </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
                <Button
                    type="submit"
                    className="h-12 w-full rounded-xl text-base font-semibold shadow-md shadow-primary/25 transition-all duration-200 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99]"
                >
                    <span>Crear cuenta</span>
                    <ArrowRight className="size-5" />
                </Button>
            </div>
        </form>
    )
}
