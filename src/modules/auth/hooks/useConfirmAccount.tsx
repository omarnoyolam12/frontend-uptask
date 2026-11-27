import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { confirmAccountAction } from '../actions/confirm-account.action'
import type { ConfirmAccountFormData } from '../schemas/confirm-account.schema'

export const useConfirmAccount = () => {
    const navigate = useNavigate()

    const confirmAccountMutation = useMutation({
        mutationFn: (formData: ConfirmAccountFormData) =>
            confirmAccountAction(formData),
        onSuccess: () => {
            setTimeout(() => {
                navigate('/auth/login', { replace: true })
            }, 3000)
        },
    })

    return {
        confirmAccountMutation,
        errorMessage: confirmAccountMutation.error
            ? getErrorMessage(confirmAccountMutation.error)
            : null,
        successMessage: confirmAccountMutation.isSuccess
            ? confirmAccountMutation.data.message ||
              'Tu cuenta ha sido confirmada. Redirigiendo al inicio de sesión...'
            : null,
    }
}
