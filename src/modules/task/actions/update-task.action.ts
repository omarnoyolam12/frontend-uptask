import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Task } from '../interfaces/task.interface'
import type { UpdateTaskFormData } from '../schemas/update-task.schema'

export const updateTaskAction = async (
    projectId: string,
    taskId: string,
    formData: UpdateTaskFormData
): Promise<ApiResponse<Task>> => {
    const { data } = await apiUpTask.put<ApiResponse<Task>>(
        `/projects/${projectId}/tasks/${taskId}`,
        formData
    )
    return data
}
