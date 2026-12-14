import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import { useAuthStore } from '@/modules/auth/store/auth.store'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import {
    changePasswordAction,
    type ChangePasswordPayload,
} from '../actions/change-password.action'

export const useChangePassword = () => {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const logout = useAuthStore((state) => state.logout)

    return useMutation({
        mutationFn: (payload: ChangePasswordPayload) =>
            changePasswordAction(payload),
        onSuccess: (response) => {
            toast.success(response.message)
            logout()
            queryClient.clear()
            navigate('/auth/login', { replace: true })
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        },
    })
}
