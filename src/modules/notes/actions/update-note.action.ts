import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Note } from '../interfaces/note.interface'
import type { NoteFormData } from '../schemas/note.schema'

export const updateNoteAction = async (
    projectId: string,
    taskId: string,
    noteId: string,
    formData: NoteFormData
): Promise<ApiResponse<Note>> => {
    const { data } = await apiUpTask.put<ApiResponse<Note>>(
        `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`,
        formData
    )
    return data
}
