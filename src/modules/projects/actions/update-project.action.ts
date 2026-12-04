import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Project } from '../interfaces/project.interface'
import type { UpdateProjectFormData } from '../schemas/update-project.schema'

export const updateProjectAction = async (
    projectId: string,
    formData: UpdateProjectFormData
): Promise<ApiResponse<Project>> => {
    const { data } = await apiUpTask.put<ApiResponse<Project>>(
        `/projects/${projectId}`,
        formData
    )
    return data
}
