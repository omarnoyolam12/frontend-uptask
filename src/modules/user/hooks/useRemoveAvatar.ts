import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import { useAuthStore } from '@/modules/auth/store/auth.store'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { removeAvatarAction } from '../actions/remove-avatar.action'

export const useRemoveAvatar = () => {
    const setUser = useAuthStore((state) => state.setUser)

    return useMutation({
        mutationFn: () => removeAvatarAction(),
        onSuccess: (response) => {
            setUser(response.data)
            toast.success(response.message)
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        },
    })
}
