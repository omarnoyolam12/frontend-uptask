import { apiUpTask } from '@/api/uptask.api'
import type { UserSummary } from '@/interfaces/user-summary.interface'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'

export const addCollaboratorAction = async (
    projectId: string,
    userId: string
): Promise<ApiResponse<UserSummary>> => {
    const { data } = await apiUpTask.post<ApiResponse<UserSummary>>(
        `/projects/${projectId}/collaborators`,
        { userId }
    )
    return data
}
