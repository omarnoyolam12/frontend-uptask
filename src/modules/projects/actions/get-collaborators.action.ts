import { apiUpTask } from '@/api/uptask.api'
import type { UserSummary } from '@/interfaces/user-summary.interface'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'

export const getCollaboratorsAction = async (
    projectId: string
): Promise<ApiResponse<UserSummary[]>> => {
    const { data } = await apiUpTask.get<ApiResponse<UserSummary[]>>(
        `/projects/${projectId}/collaborators`
    )
    return data
}
