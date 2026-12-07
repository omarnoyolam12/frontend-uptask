import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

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
        onSuccess: (_response, { projectId, taskId }) => {
            queryClient.removeQueries({
                queryKey: taskKeys.detail(projectId, taskId),
            })
            queryClient.invalidateQueries({
                queryKey: taskKeys.all(projectId),
                exact: true,
            })
            navigate(`/projects/${projectId}`)
        },
    })
}
