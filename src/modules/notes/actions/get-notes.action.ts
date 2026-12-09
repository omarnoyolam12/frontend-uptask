import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Note } from '../interfaces/note.interface'

export const getNotesAction = async (
    projectId: string,
    taskId: string
): Promise<ApiResponse<Note[]>> => {
    const { data } = await apiUpTask.get<ApiResponse<Note[]>>(
        `/projects/${projectId}/tasks/${taskId}/notes`
    )
    return data
}
