import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Task } from '../interfaces/task.interface'

export const deleteTaskAction = async (
    projectId: string,
    taskId: string
): Promise<ApiResponse<Task>> => {
    const { data } = await apiUpTask.delete<ApiResponse<Task>>(
        `/projects/${projectId}/tasks/${taskId}`
    )
    return data
}
