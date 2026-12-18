import { Link } from 'react-router'
import { ArrowLeft } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Footer, Logo, ResetPasswordForm } from '../components'

export const ResetPasswordPage = () => {
    return (
        <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 dark:bg-background">
            {/* Brand Header */}
            <Logo />

            {/* Reset Password Card */}
            <Card className="w-full max-w-120 rounded-xl border-0 bg-card p-6 shadow-xl ring-0 sm:p-8">
                <CardContent className="flex flex-col gap-0 p-0">
                    {/* Title & Subtitle */}
                    <div className="mb-6 text-center">
                        <h1 className="text-2xl leading-8 font-bold tracking-tight text-foreground sm:text-[28px] sm:leading-9">
                            Restablecer contraseña
                        </h1>
                        <p className="mt-1.5 text-sm leading-relaxed text-secondary-foreground/75 dark:text-muted-foreground">
                            Ingresa el código de 6 dígitos enviado a tu correo y
                            define tu nueva contraseña.
                        </p>
                    </div>

                    {/* Reset Password Form */}
                    <ResetPasswordForm />

                    {/* Back to Login Link */}
                    <div className="mt-6 text-center">
                        <Link
                            to="/auth/login"
                            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-secondary-foreground/75 transition-colors hover:text-foreground dark:text-muted-foreground"
                        >
                            <ArrowLeft className="size-4" />
                            <span>Volver a iniciar sesión</span>
                        </Link>
                    </div>
                </CardContent>
            </Card>

            {/* Footer */}
            <Footer />
        </main>
    )
}
