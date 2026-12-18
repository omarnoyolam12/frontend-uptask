import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { createNoteAction } from '../actions/create-note.action'
import { noteKeys } from '../query-keys/note.keys'
import type { NoteFormData } from '../schemas/note.schema'

export interface CreateNoteVariables {
    projectId: string
    taskId: string
    formData: NoteFormData
}

export const useCreateNote = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ projectId, taskId, formData }: CreateNoteVariables) =>
            createNoteAction(projectId, taskId, formData),
        onSuccess: (response, { projectId, taskId }) => {
            queryClient.invalidateQueries({
                queryKey: noteKeys.all(projectId, taskId),
                exact: true,
            })
            toast.success(response.message)
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        },
    })
}
