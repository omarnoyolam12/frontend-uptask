import { Link } from 'react-router'
import { ArrowLeft, MailCheck, ShieldCheck } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'
import { Footer, Logo, OtpForm } from '../components'

export const ConfirmAccountPage = () => {
    return (
        <main className="flex min-h-screen w-full flex-col items-center justify-center p-4 sm:p-8 dark:bg-background">
            {/* Brand Header */}
            <Logo />

            {/* Confirm Account Card */}
            <Card className="w-full max-w-120 rounded-xl border-0 bg-card p-6 shadow-xl ring-0 sm:p-8">
                <CardContent className="flex flex-col items-center gap-0 p-0 text-center">
                    {/* Icon Badge */}
                    <div className="relative mb-4 flex items-center justify-center">
                        <div className="flex size-16 items-center justify-center rounded-full bg-primary-fixed shadow-sm">
                            <MailCheck className="size-8 text-primary" />
                        </div>
                        <div className="absolute -right-1 -bottom-1 flex size-6 items-center justify-center rounded-full bg-card shadow-sm">
                            <ShieldCheck className="size-4 text-primary" />
                        </div>
                    </div>

                    {/* Title & Description */}
                    <h1 className="mb-1 text-xl leading-7 font-bold tracking-tight text-foreground">
                        Confirma tu cuenta
                    </h1>
                    <p className="mb-6 max-w-95 text-sm leading-relaxed text-secondary-foreground/75 dark:text-muted-foreground">
                        Hemos enviado un código de seguridad de 6 dígitos a{' '}
                        <span className="font-semibold text-foreground">
                            camila@uptask.app
                        </span>
                        . Ingrésalo a continuación para activar tu cuenta.
                    </p>

                    {/* OTP Form */}
                    <OtpForm />

                    {/* Resend & Back to Login */}
                    <div className="flex w-full flex-col items-center gap-2 pt-1">
                        <div className="flex items-center gap-1 text-[13px] text-secondary-foreground/75 dark:text-muted-foreground">
                            <span>¿No recibiste el correo?</span>
                            <button
                                type="button"
                                className="cursor-pointer font-semibold text-primary transition-colors hover:text-primary-container hover:underline focus:outline-none"
                            >
                                Reenviar código ahora
                            </button>
                        </div>

                        <div className="my-1 h-0.5 w-12 rounded-full bg-surface-high" />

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
