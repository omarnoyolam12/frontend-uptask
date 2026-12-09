import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { taskKeys } from '@/modules/task/query-keys/task.keys'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { updateNoteAction } from '../actions/update-note.action'
import type { NoteFormData } from '../schemas/note.schema'

export interface UpdateNoteVariables {
    projectId: string
    taskId: string
    noteId: string
    formData: NoteFormData
}

export const useUpdateNote = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            projectId,
            taskId,
            noteId,
            formData,
        }: UpdateNoteVariables) =>
            updateNoteAction(projectId, taskId, noteId, formData),
        onSuccess: (response, { projectId, taskId }) => {
            queryClient.invalidateQueries({
                queryKey: taskKeys.notes(projectId, taskId),
                exact: true,
            })
            toast.success(response.message)
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        },
    })
}
