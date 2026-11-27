import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { RefreshSession } from '../interfaces/refresh.response'

export const refreshSessionAction = async (): Promise<
    ApiResponse<RefreshSession>
> => {
    const { data } =
        await apiUpTask.get<ApiResponse<RefreshSession>>('/auth/refresh')
    return data
}
