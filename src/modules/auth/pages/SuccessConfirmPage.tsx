import { Link, Navigate, useLocation } from 'react-router'
import { ArrowRight, BadgeCheck, Check } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Footer, Logo } from '../components'

const BENEFITS = [
    'Espacio de trabajo personal activado',
    'Acceso inmediato a tableros, sprints y notas',
] as const

export const SuccessConfirmPage = () => {
    const location = useLocation()
    const isConfirmed = Boolean(
        (location.state as { confirm?: boolean } | null)?.confirm
    )

    if (!isConfirmed) {
        return <Navigate to="/" replace />
    }

    return (
        <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 dark:bg-background">
            {/* Brand Header */}
            <Logo />

            {/* Master Stage Card */}
            <Card className="relative w-full max-w-lg overflow-hidden rounded-3xl border-0 bg-card p-8 shadow-xl ring-0 sm:p-10">
                {/* Subtle decorative ambiance accents */}
                <div className="pointer-events-none absolute -top-12 -right-12 size-32 rounded-full bg-primary-fixed/40 blur-2xl dark:bg-primary/15" />
                <div className="pointer-events-none absolute -bottom-12 -left-12 size-32 rounded-full bg-surface-high/60 blur-2xl dark:bg-surface-high/30" />

                <CardContent className="relative flex flex-col items-center gap-0 p-0 text-center">
                    {/* Confirmation & Success Icon */}
                    <div className="relative mb-5">
                        <div className="flex size-20 items-center justify-center rounded-full bg-surface-low shadow-inner">
                            <div className="flex size-14 items-center justify-center rounded-full bg-card shadow-sm">
                                <BadgeCheck className="size-8 text-primary" />
                            </div>
                        </div>
                        <div className="absolute -right-1 -bottom-1 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-sm">
                            <Check className="size-3.5 stroke-3" />
                        </div>
                    </div>

                    {/* Status Badge */}
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-surface-low px-3 py-1 text-[13px] font-medium text-primary">
                        <span className="size-2 animate-pulse rounded-full bg-primary" />
                        <span>Verificación completada</span>
                    </div>

                    {/* Heading & Explanation */}
                    <h1 className="mb-3 text-[28px] leading-9 font-bold tracking-tight text-foreground">
                        ¡Cuenta activada con éxito!
                    </h1>
                    <p className="mb-6 max-w-sm text-sm leading-relaxed text-secondary-foreground/75 dark:text-muted-foreground">
                        Tu correo electrónico ha sido verificado. Tu espacio de
                        trabajo en UpTask ya está listo para comenzar a
                        organizar proyectos y sincronizar con tu equipo.
                    </p>

                    {/* Immediate Benefits Checklist */}
                    <div className="mb-8 w-full space-y-3 rounded-2xl bg-surface-low p-4 text-left sm:p-5">
                        {BENEFITS.map((benefit) => (
                            <div
                                key={benefit}
                                className="flex items-center gap-3"
                            >
                                <div className="flex size-6 shrink-0 items-center justify-center rounded-full bg-card text-primary shadow-sm">
                                    <Check className="size-3.5 stroke-[2.5]" />
                                </div>
                                <span className="text-[13px] font-medium text-foreground">
                                    {benefit}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Primary Action Button */}
                    <Link
                        to="/auth/login"
                        replace
                        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground shadow-md shadow-primary/25 transition-all hover:bg-primary-container active:scale-[0.99]"
                    >
                        <span>Iniciar Sesión</span>
                        <ArrowRight className="size-4.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </CardContent>
            </Card>

            {/* Footer */}
            <Footer />
        </main>
    )
}
