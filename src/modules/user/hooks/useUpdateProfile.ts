import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'

import { useAuthStore } from '@/modules/auth/store/auth.store'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { updateProfileAction } from '../actions/update-profile.action'
import type { UpdateProfileFormData } from '../schemas/update-profile.schema'

export const useUpdateProfile = () => {
    const setUser = useAuthStore((state) => state.setUser)

    return useMutation({
        mutationFn: (formData: UpdateProfileFormData) =>
            updateProfileAction(formData),
        onSuccess: (response) => {
            setUser(response.data)
            toast.success(response.message)
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        },
    })
}
