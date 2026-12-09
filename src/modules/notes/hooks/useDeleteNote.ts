import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { deleteNoteAction } from '../actions/delete-note.action'
import { noteKeys } from '../query-keys/note.keys'

export interface DeleteNoteVariables {
    projectId: string
    taskId: string
    noteId: string
}

export const useDeleteNote = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ projectId, taskId, noteId }: DeleteNoteVariables) =>
            deleteNoteAction(projectId, taskId, noteId),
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
