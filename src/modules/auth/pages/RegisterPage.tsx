import { Link } from 'react-router'

import { Card, CardContent } from '@/components/ui/card'
import { Logo, RegisterForm, Footer } from '../components'

export const RegisterPage = () => {
    return (
        <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 dark:bg-background">
            {/* Brand Header */}
            <Logo />

            {/* Register Card */}
            <Card className="w-full max-w-120 rounded-xl border-0 bg-card p-6 shadow-xl ring-0 sm:p-8">
                <CardContent className="flex flex-col gap-0 p-0">
                    {/* Header */}
                    <div className="mb-6 text-center">
                        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-surface-container/60 px-2.5 py-1 dark:bg-surface-container">
                            <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                            <span className="text-[11px] font-semibold tracking-wide text-secondary-foreground/75 uppercase dark:text-muted-foreground">
                                Workspace Pro v2.4
                            </span>
                        </div>
                        <h1 className="mb-1 text-[28px] leading-9 font-bold tracking-tight text-foreground">
                            Crear una cuenta
                        </h1>
                        <p className="mx-auto max-w-95 text-sm leading-relaxed text-secondary-foreground/75 dark:text-muted-foreground">
                            Comienza a organizar tareas y colaborar con tu
                            equipo en minutos.
                        </p>
                    </div>

                    {/* Register Form */}
                    <RegisterForm />

                    {/* Login Link */}
                    <div className="mt-6 pt-1 text-center">
                        <p className="text-sm text-secondary-foreground/75 dark:text-muted-foreground">
                            ¿Ya tienes una cuenta?
                            <Link
                                to="/auth/login"
                                className="ml-1.5 text-base font-bold text-primary transition-colors hover:text-primary-container hover:underline"
                            >
                                Inicia sesión
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Footer */}
            <Footer />
        </main>
    )
}
