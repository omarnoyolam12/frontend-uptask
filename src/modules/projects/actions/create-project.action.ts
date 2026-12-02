import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Project } from '../interfaces/project.interface'
import type { CreateProjectFormData } from '../schemas/create-project.schema'

export const createProjectAction = async (
    formData: CreateProjectFormData
): Promise<ApiResponse<Project>> => {
    const { data } = await apiUpTask.post<ApiResponse<Project>>(
        '/projects',
        formData
    )
    return data
}
