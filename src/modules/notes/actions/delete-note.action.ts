import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Note } from '../interfaces/note.interface'

export const deleteNoteAction = async (
    projectId: string,
    taskId: string,
    noteId: string
): Promise<ApiResponse<Note>> => {
    const { data } = await apiUpTask.delete<ApiResponse<Note>>(
        `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`
    )
    return data
}
