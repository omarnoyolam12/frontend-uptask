import { ResendConfirmationSchema } from '../schemas/resend-confirmation.schema'
import { useResendConfirmation } from '../hooks/useResendConfirmation'

interface ResendConfirmationButtonProps {
    email?: string
}

export const ResendConfirmationButton = ({
    email,
}: ResendConfirmationButtonProps) => {
    const {
        resendConfirmationMutation,
        cooldown,
        isDisabled,
        errorMessage,
        successMessage,
    } = useResendConfirmation()

    const parsedEmail = ResendConfirmationSchema.safeParse({ email })
    const canResend = parsedEmail.success

    const handleResend = () => {
        if (!parsedEmail.success || isDisabled) return
        resendConfirmationMutation.mutate(parsedEmail.data)
    }

    const buttonLabel = resendConfirmationMutation.isPending
        ? 'Reenviando...'
        : cooldown > 0
          ? `Reenviar en ${cooldown}s`
          : 'Reenviar código ahora'

    return (
        <div className="flex flex-col items-center gap-1.5">
            <div className="flex items-center gap-1 text-[13px] text-secondary-foreground/75 dark:text-muted-foreground">
                <span>¿No recibiste el correo?</span>
                <button
                    type="button"
                    disabled={!canResend || isDisabled}
                    onClick={handleResend}
                    className="cursor-pointer font-semibold text-primary transition-colors hover:text-primary-container hover:underline focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 disabled:no-underline"
                >
                    {buttonLabel}
                </button>
            </div>

            {errorMessage && (
                <p
                    role="alert"
                    className="text-xs font-medium text-destructive"
                >
                    {errorMessage}
                </p>
            )}

            {successMessage && (
                <p
                    role="status"
                    className="text-xs font-medium text-emerald-600 dark:text-emerald-400"
                >
                    {successMessage}
                </p>
            )}
        </div>
    )
}
