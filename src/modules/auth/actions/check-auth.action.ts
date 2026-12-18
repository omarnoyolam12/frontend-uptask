import { apiUpTask } from '@/api/uptask.api'
import type { User } from '@/modules/user/interfaces/user.interface'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Login } from '../interfaces/login.response'
import type { RefreshSession } from '../interfaces/refresh.response'

export const checkAuthAction = async (): Promise<Login> => {
    const { data: refreshResponse } =
        await apiUpTask.post<ApiResponse<RefreshSession>>('/auth/refresh')
    const { accessToken } = refreshResponse.data

    const { data: userResponse } = await apiUpTask.get<ApiResponse<User>>(
        '/users/me',
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    )

    return {
        accessToken,
        user: userResponse.data,
    }
}
