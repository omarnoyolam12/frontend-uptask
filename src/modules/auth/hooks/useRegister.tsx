import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { registerAction } from '../actions/register.action'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import type { RegisterFormData } from '../schemas/register.schema'

export const useRegister = () => {
    const navigate = useNavigate()

    const registerMutation = useMutation({
        mutationFn: (formData: RegisterFormData) => registerAction(formData),
        onSuccess: (response, variables) => {
            const email = response.data?.email ?? variables.email
            navigate('/auth/confirm-account', { state: { email } })
        },
    })

    return {
        registerMutation,
        errorMessage: registerMutation.error
            ? getErrorMessage(registerMutation.error)
            : null,
    }
}
