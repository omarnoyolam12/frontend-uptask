import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { updateTaskAction } from '../actions/update-task.action'
import { taskKeys } from '../query-keys/task.keys'
import type { UpdateTaskFormData } from '../schemas/update-task.schema'

export interface UpdateTaskVariables {
    projectId: string
    taskId: string
    formData: UpdateTaskFormData
}

export const useUpdateTask = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ projectId, taskId, formData }: UpdateTaskVariables) =>
            updateTaskAction(projectId, taskId, formData),
        onSuccess: (response, { projectId, taskId }) => {
            queryClient.setQueryData(
                taskKeys.detail(projectId, taskId),
                response.data
            )
            queryClient.invalidateQueries({
                queryKey: taskKeys.all(projectId),
                exact: true,
            })
            toast.success(response.message)
        },
        onError: (error) => {
            toast.error(getErrorMessage(error))
        },
    })
}
