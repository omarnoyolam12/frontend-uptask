import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Task } from '../interfaces/task.interface'
import type { CreateTaskFormData } from '../schemas/create-task.schema'

export const createTaskAction = async (
    projectId: string,
    formData: CreateTaskFormData
): Promise<ApiResponse<Task>> => {
    const { data } = await apiUpTask.post<ApiResponse<Task>>(
        `/projects/${projectId}/tasks`,
        formData
    )
    return data
}
