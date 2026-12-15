import { AlertCircle, Info, Loader2, Mail } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useForgotPassword } from '../hooks/useForgotPassword'

export const ForgotPasswordForm = () => {
    const { register, errors, onSubmit, isPending, errorMessage } =
        useForgotPassword()

    return (
        <>
            <form
                className="flex flex-col gap-5"
                onSubmit={onSubmit}
                noValidate
            >
                {errorMessage && (
                    <div
                        role="alert"
                        className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                    >
                        <AlertCircle className="size-4 shrink-0" />
                        <span>{errorMessage}</span>
                    </div>
                )}

                <div className="flex flex-col gap-1.5">
                    <Label
                        htmlFor="email"
                        className="text-[13px] font-medium text-foreground"
                    >
                        Correo electrónico
                    </Label>
                    <div className="relative flex items-center">
                        <Mail className="pointer-events-none absolute left-3.5 size-5 text-muted-foreground" />
                        <Input
                            id="email"
                            type="email"
                            placeholder="tu@correo.com"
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

                <Button
                    type="submit"
                    size="lg"
                    disabled={isPending}
                    className="h-11 w-full rounded-full text-base font-semibold shadow-md shadow-primary/20 transition-all duration-150 hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99]"
                >
                    {isPending ? (
                        <>
                            <Loader2 className="size-4.5 animate-spin" />
                            <span>Enviando código...</span>
                        </>
                    ) : (
                        <span>Enviar código</span>
                    )}
                </Button>
            </form>

            <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-surface-low p-3.5 text-secondary-foreground/75 dark:text-muted-foreground">
                <Info className="mt-0.5 size-4.5 shrink-0" />
                <p className="text-xs leading-relaxed sm:text-sm">
                    Si existe una cuenta con ese correo, te enviamos un código
                </p>
            </div>
        </>
    )
}
