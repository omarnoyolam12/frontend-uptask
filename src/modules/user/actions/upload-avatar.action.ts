import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { User } from '../interfaces/user.interface'

export const uploadAvatarAction = async (
    file: File
): Promise<ApiResponse<User>> => {
    const formData = new FormData()
    formData.append('avatar', file)

    const { data } = await apiUpTask.put<ApiResponse<User>>(
        '/users/me/avatar',
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }
    )
    return data
}
