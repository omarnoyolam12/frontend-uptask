import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { taskKeys } from '@/modules/task/query-keys/task.keys'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { deleteNoteAction } from '../actions/delete-note.action'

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
