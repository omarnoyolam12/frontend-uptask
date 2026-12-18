import { useNavigate } from 'react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { forgotPasswordAction } from '../actions/forgot-password.action'
import {
    ForgotPasswordSchema,
    type ForgotPasswordFormData,
} from '../schemas/forgot-password.schema'

export const useForgotPassword = () => {
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(ForgotPasswordSchema),
        defaultValues: {
            email: '',
        },
    })

    const forgotPasswordMutation = useMutation({
        mutationFn: (formData: ForgotPasswordFormData) =>
            forgotPasswordAction(formData),
        onSuccess: (_response, variables) => {
            navigate('/auth/reset-password', {
                state: { email: variables.email },
            })
        },
    })

    const onSubmit = handleSubmit((data) => {
        forgotPasswordMutation.mutate(data)
    })

    return {
        register,
        errors,
        onSubmit,
        forgotPasswordMutation,
        isPending: forgotPasswordMutation.isPending,
        isSuccess: forgotPasswordMutation.isSuccess,
        errorMessage: forgotPasswordMutation.error
            ? getErrorMessage(forgotPasswordMutation.error)
            : null,
        successMessage: forgotPasswordMutation.isSuccess
            ? forgotPasswordMutation.data.message ||
              'Código enviado. Revisa tu correo electrónico.'
            : null,
    }
}
