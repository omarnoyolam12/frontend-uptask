import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Note } from '../interfaces/note.interface'
import type { NoteFormData } from '../schemas/note.schema'

export const createNoteAction = async (
    projectId: string,
    taskId: string,
    formData: NoteFormData
): Promise<ApiResponse<Note>> => {
    const { data } = await apiUpTask.post<ApiResponse<Note>>(
        `/projects/${projectId}/tasks/${taskId}/notes`,
        formData
    )
    return data
}
