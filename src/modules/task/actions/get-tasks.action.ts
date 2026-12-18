import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Task } from '../interfaces/task.interface'

export const getTasksAction = async (
    projectId: string
): Promise<ApiResponse<Task[]>> => {
    const { data } = await apiUpTask.get<ApiResponse<Task[]>>(
        `/projects/${projectId}/tasks`
    )
    return data
}
