import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import { useAuthStore } from '@/modules/auth/store/auth.store'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { uploadAvatarAction } from '../actions/upload-avatar.action'

export const useUploadAvatar = () => {
    const setUser = useAuthStore((state) => state.setUser)

    return useMutation({
        mutationFn: (file: File) => uploadAvatarAction(file),
        onSuccess: (response) => {
            setUser(response.data)
            toast.success(response.message)
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        },
    })
}
