import { Link } from 'react-router'

import { Card, CardContent } from '@/components/ui/card'
import { Footer, ForgotPasswordForm, Logo } from '../components'

export const ForgotPasswordPage = () => {
    return (
        <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 dark:bg-background">
            {/* Brand Header */}
            <Logo />

            {/* Forgot Password Card */}
            <Card className="w-full max-w-120 rounded-xl border-0 bg-card p-6 shadow-xl ring-0 sm:p-8">
                <CardContent className="flex flex-col gap-0 p-0">
                    {/* Title & Subtitle */}
                    <div className="mb-6 text-center">
                        <h1 className="text-2xl leading-8 font-bold tracking-tight text-foreground sm:text-[28px] sm:leading-9">
                            ¿Olvidaste tu contraseña?
                        </h1>
                        <p className="mt-1.5 text-sm leading-5 text-secondary-foreground/75 dark:text-muted-foreground">
                            Ingresa tu correo electrónico y te enviaremos un
                            código para restablecer tu acceso.
                        </p>
                    </div>

                    {/* Forgot Password Form */}
                    <ForgotPasswordForm />

                    {/* Login Link */}
                    <div className="mt-6 flex justify-center border-t border-border/40 pt-4 text-center">
                        <Link
                            to="/auth/login"
                            className="text-sm text-secondary-foreground/75 transition-colors hover:text-foreground dark:text-muted-foreground"
                        >
                            ¿Recordaste tu contraseña?{' '}
                            <span className="font-semibold text-primary hover:underline">
                                Iniciar sesión
                            </span>
                        </Link>
                    </div>
                </CardContent>
            </Card>

            {/* Footer */}
            <Footer />
        </main>
    )
}
