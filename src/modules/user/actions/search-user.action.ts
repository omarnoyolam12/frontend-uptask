import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { UserSummary } from '../interfaces/user-summary.interface'

export const searchUserAction = async (
    q: string
): Promise<ApiResponse<UserSummary[]>> => {
    const { data } = await apiUpTask.get<ApiResponse<UserSummary[]>>(
        `/users/search/${q}`
    )
    return data
}
