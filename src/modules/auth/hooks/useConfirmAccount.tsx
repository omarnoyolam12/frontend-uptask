import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { confirmAccountAction } from '../actions/confirm-account.action'
import {
    ConfirmAccountSchema,
    type ConfirmAccountFormData,
} from '../schemas/confirm-account.schema'

export const useConfirmAccount = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const initialEmail =
        (location.state as { email?: string } | null)?.email ?? ''

    const {
        register,
        control,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<ConfirmAccountFormData>({
        resolver: zodResolver(ConfirmAccountSchema),
        defaultValues: {
            email: initialEmail,
            code: '',
        },
    })

    const code = useWatch({
        control,
        name: 'code',
        defaultValue: '',
    })

    const confirmAccountMutation = useMutation({
        mutationFn: (formData: ConfirmAccountFormData) =>
            confirmAccountAction(formData),
        onSuccess: () => {
            navigate('/auth/success-confirm', {
                replace: true,
                state: { confirm: true },
            })
        },
    })

    const onSubmit = handleSubmit((data) => {
        confirmAccountMutation.mutate(data)
    })

    return {
        register,
        code,
        setValue,
        errors,
        onSubmit,
        hasInitialEmail: Boolean(initialEmail),
        isPending: confirmAccountMutation.isPending,
        isSuccess: confirmAccountMutation.isSuccess,
        errorMessage: confirmAccountMutation.error
            ? getErrorMessage(confirmAccountMutation.error)
            : null,
        successMessage: confirmAccountMutation.isSuccess
            ? confirmAccountMutation.data.message ||
              'Tu cuenta ha sido confirmada. Redirigiendo al inicio de sesión...'
            : null,
    }
}
