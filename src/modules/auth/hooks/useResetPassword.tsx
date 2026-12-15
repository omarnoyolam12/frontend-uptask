import { useLocation, useNavigate } from 'react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'
import { toast } from 'sonner'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import {
    resetPasswordAction,
    type ResetPasswordPayload,
} from '../actions/reset-password.action'
import {
    ResetPasswordSchema,
    type ResetPasswordFormData,
} from '../schemas/reset-password.schema'

export const useResetPassword = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const email = (location.state as { email?: string } | null)?.email ?? ''

    const {
        register,
        control,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetPasswordFormData>({
        resolver: zodResolver(ResetPasswordSchema),
        defaultValues: {
            code: '',
            newPassword: '',
            confirmNewPassword: '',
        },
    })

    const code = useWatch({
        control,
        name: 'code',
        defaultValue: '',
    })

    const resetPasswordMutation = useMutation({
        mutationFn: (payload: ResetPasswordPayload) =>
            resetPasswordAction(payload),
        onSuccess: () => {
            toast.success('Contraseña actualizada, inicia sesión')
            navigate('/auth/login', { replace: true })
        },
    })

    const onSubmit = handleSubmit(({ code: otpCode, newPassword }) => {
        resetPasswordMutation.mutate({
            email,
            code: otpCode,
            newPassword,
        })
    })

    return {
        register,
        code,
        setValue,
        errors,
        onSubmit,
        email,
        hasEmail: Boolean(email),
        resetPasswordMutation,
        isPending: resetPasswordMutation.isPending,
        errorMessage: resetPasswordMutation.error
            ? getErrorMessage(resetPasswordMutation.error)
            : null,
    }
}
