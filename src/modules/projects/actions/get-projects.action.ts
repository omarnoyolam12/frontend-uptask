import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Project } from '../interfaces/project.interface'

export const getProjectsAction = async (): Promise<ApiResponse<Project[]>> => {
    const { data } = await apiUpTask.get<ApiResponse<Project[]>>('/projects')
    return data
}
