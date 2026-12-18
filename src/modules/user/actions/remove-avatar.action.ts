import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { User } from '../interfaces/user.interface'

export const removeAvatarAction = async (): Promise<ApiResponse<User>> => {
    const { data } =
        await apiUpTask.delete<ApiResponse<User>>('/users/me/avatar')
    return data
}
