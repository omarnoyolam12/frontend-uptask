import { useLocation, useNavigate } from 'react-router'
import { queryClient } from '@/lib/query-client'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { ApiError } from '@/api/api-error'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { loginAction } from '../actions/login.action'
import { useAuthStore } from '../store/auth.store'
import { LoginSchema, type LoginFormData } from '../schemas/login.schema'

export const useLogin = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const login = useAuthStore((state) => state.login)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    })

    const loginMutation = useMutation({
        mutationFn: (formData: LoginFormData) => loginAction(formData),
        onSuccess: (response) => {
            login(response.data)
            queryClient.setQueryData(['auth', 'me'], response.data)
            const from =
                (location.state as { from?: { pathname?: string } } | null)
                    ?.from?.pathname || '/dashboard'
            navigate(from, { replace: true })
        },
        onError: (error, variables) => {
            if (error instanceof ApiError && error.status === 403) {
                navigate('/auth/confirm-account', {
                    state: { email: variables.email },
                })
            }
        },
    })

    const onSubmit = handleSubmit((data) => {
        loginMutation.mutate(data)
    })

    return {
        register,
        errors,
        onSubmit,
        isPending: loginMutation.isPending,
        loginMutation,
        errorMessage: loginMutation.error
            ? getErrorMessage(loginMutation.error)
            : null,
    }
}
