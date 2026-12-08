import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { deleteTaskAction } from '../actions/delete-task.action'
import { taskKeys } from '../query-keys/task.keys'

export interface DeleteTaskVariables {
    projectId: string
    taskId: string
}

export const useDeleteTask = () => {
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    return useMutation({
        mutationFn: ({ projectId, taskId }: DeleteTaskVariables) =>
            deleteTaskAction(projectId, taskId),
        onSuccess: (response, { projectId, taskId }) => {
            queryClient.removeQueries({
                queryKey: taskKeys.detail(projectId, taskId),
            })
            queryClient.invalidateQueries({
                queryKey: taskKeys.all(projectId),
                exact: true,
            })
            toast.success(response.message)
            navigate(`/projects/${projectId}`)
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        },
    })
}
