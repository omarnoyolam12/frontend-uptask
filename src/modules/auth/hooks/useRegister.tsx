import { useMutation } from '@tanstack/react-query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, useWatch } from 'react-hook-form'
import { useNavigate } from 'react-router'

import { registerAction } from '../actions/register.action'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import {
    RegisterSchema,
    type RegisterFormData,
} from '../schemas/register.schema'

const getPasswordStrength = (password: string): number => {
    if (!password) return 0
    if (password.length < 8) return 1

    let score = 1
    if (/[A-Z]/.test(password)) score += 1
    if (/[0-9]/.test(password)) score += 1
    if (/[^A-Za-z0-9]/.test(password)) score += 1

    return score
}

export const useRegister = () => {
    const navigate = useNavigate()

    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(RegisterSchema),
        defaultValues: {
            name: '',
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
        },
    })

    const password = useWatch({
        control,
        name: 'password',
        defaultValue: '',
    })
    const passwordStrength = getPasswordStrength(password)

    const registerMutation = useMutation({
        mutationFn: (formData: RegisterFormData) => registerAction(formData),
        onSuccess: (response, variables) => {
            const email = response.data?.email ?? variables.email
            navigate('/auth/confirm-account', { state: { email } })
        },
    })

    const onSubmit = handleSubmit((data) => {
        registerMutation.mutate(data)
    })

    return {
        register,
        errors,
        onSubmit,
        passwordStrength,
        isPending: registerMutation.isPending,
        errorMessage: registerMutation.error
            ? getErrorMessage(registerMutation.error)
            : null,
    }
}
