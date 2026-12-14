import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { User } from '../interfaces/user.interface'
import type { UpdateProfileFormData } from '../schemas/update-profile.schema'

export const updateProfileAction = async (
    formData: UpdateProfileFormData
): Promise<ApiResponse<User>> => {
    const { currentPassword, ...values } = formData
    const { data } = await apiUpTask.put<ApiResponse<User>>('/users/me', {
        values,
        ...(currentPassword && { currentPassword }),
    })
    return data
}
