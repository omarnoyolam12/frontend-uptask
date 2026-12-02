import { apiUpTask } from '@/api/uptask.api'
import type { UserSummary } from '@/interfaces/user-summary.interface'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'

export const removeCollaboratorAction = async (
    projectId: string,
    userId: string
): Promise<ApiResponse<UserSummary>> => {
    const { data } = await apiUpTask.delete<ApiResponse<UserSummary>>(
        `/projects/${projectId}/collaborators/${userId}`
    )
    return data
}
