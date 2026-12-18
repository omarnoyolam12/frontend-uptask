import { Link } from 'react-router'
import { ShieldCheck } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Logo, LoginForm, Footer, DemoCredentials } from '../components'

export const LoginPage = () => {
    return (
        <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 dark:bg-background">
            {/* Brand Header */}
            <Logo />

            {/* Login Card */}
            <Card className="w-full max-w-120 rounded-xl border-0 bg-card p-6 shadow-xl ring-0 sm:p-8">
                <CardContent className="flex flex-col gap-0 p-0">
                    {/* Security & Version Badge Row */}
                    <div className="mb-6 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                            <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <ShieldCheck className="size-4.5" />
                            </div>
                            <span className="text-[11px] font-semibold tracking-wider text-secondary-foreground/75 uppercase dark:text-muted-foreground">
                                Acceso Seguro
                            </span>
                        </div>

                        <div className="flex items-center gap-1.5 rounded-full bg-surface-container/60 px-2.5 py-1 text-[11px] font-semibold text-secondary-foreground/75 dark:bg-surface-container dark:text-muted-foreground">
                            <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                            <span>v1.0 en línea</span>
                        </div>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="mb-6">
                        <h1 className="text-[28px] leading-9 font-bold tracking-tight text-foreground">
                            Iniciar sesión
                        </h1>
                        <p className="mt-1 text-sm leading-5 text-secondary-foreground/75 dark:text-muted-foreground">
                            Ingresa a tu espacio de trabajo para continuar
                            gestionando tus proyectos.
                        </p>
                    </div>

                    {/* Login Form */}
                    <LoginForm />

                    {/* Register Link */}
                    <div className="mt-6 flex items-center justify-center pt-4 text-center">
                        <p className="text-sm text-secondary-foreground/75 dark:text-muted-foreground">
                            ¿No tienes cuenta?
                            <Link
                                to="/auth/register"
                                className="ml-1.5 text-base font-bold text-primary transition-colors hover:text-primary-container hover:underline"
                            >
                                Regístrate
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* Demo Credentials */}
            <DemoCredentials />

            {/* Footer */}
            <Footer />
        </main>
    )
}
