import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { logoutAction } from '../actions/logout.action'
import { useAuthStore } from '../store/auth.store'

export const useLogout = () => {
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const logout = useAuthStore((state) => state.logout)

    return useMutation({
        mutationFn: () => logoutAction(),
        onSettled: () => {
            logout()
            queryClient.clear()
            navigate('/auth/login', { replace: true })
        },
    })
}
