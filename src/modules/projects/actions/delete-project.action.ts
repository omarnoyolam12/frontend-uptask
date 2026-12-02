import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Project } from '../interfaces/project.interface'
import type { DeleteProjectFormData } from '../schemas/delete-project.schema'

export const deleteProjectAction = async (
    projectId: string,
    formData: DeleteProjectFormData
): Promise<ApiResponse<Project>> => {
    const { data } = await apiUpTask.delete<ApiResponse<Project>>(
        `/projects/${projectId}`,
        { data: formData }
    )
    return data
}
