import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Project } from '../interfaces/project.interface'

export const getProjectAction = async (
    projectId: string
): Promise<ApiResponse<Project>> => {
    const { data } = await apiUpTask.get<ApiResponse<Project>>(
        `/projects/${projectId}`
    )
    return data
}
