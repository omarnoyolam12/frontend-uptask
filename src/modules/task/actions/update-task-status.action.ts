import { apiUpTask } from '@/api/uptask.api'
import type { TaskStatus } from '@/interfaces/task-status.interface'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Task } from '../interfaces/task.interface'

export const updateTaskStatusAction = async (
    projectId: string,
    taskId: string,
    status: TaskStatus
): Promise<ApiResponse<Task>> => {
    const { data } = await apiUpTask.patch<ApiResponse<Task>>(
        `/projects/${projectId}/tasks/${taskId}/status`,
        { status }
    )
    return data
}
