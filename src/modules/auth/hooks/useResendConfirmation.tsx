import { useEffect, useState } from 'react'
import { useMutation } from '@tanstack/react-query'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { resendConfirmationAction } from '../actions/resend-confirmation.action'
import type { ResendConfirmationFormData } from '../schemas/resend-confirmation.schema'

const DEFAULT_COOLDOWN_SECONDS = 60

export const useResendConfirmation = (
    cooldownSeconds = DEFAULT_COOLDOWN_SECONDS
) => {
    const [cooldown, setCooldown] = useState(0)

    useEffect(() => {
        if (cooldown <= 0) return

        const timer = setTimeout(() => {
            setCooldown((prev) => prev - 1)
        }, 1000)

        return () => clearTimeout(timer)
    }, [cooldown])

    const resendConfirmationMutation = useMutation({
        mutationFn: (formData: ResendConfirmationFormData) =>
            resendConfirmationAction(formData),
        onSuccess: () => {
            setCooldown(cooldownSeconds)
        },
    })

    return {
        resendConfirmationMutation,
        cooldown,
        isDisabled: resendConfirmationMutation.isPending || cooldown > 0,
        errorMessage: resendConfirmationMutation.error
            ? getErrorMessage(resendConfirmationMutation.error)
            : null,
        successMessage: resendConfirmationMutation.isSuccess
            ? resendConfirmationMutation.data.message ||
              'Código reenviado. Revisa tu correo electrónico.'
            : null,
    }
}
