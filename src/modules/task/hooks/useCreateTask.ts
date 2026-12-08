import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

import { getErrorMessage } from '@/shared/utils/get-error-message'
import { createTaskAction } from '../actions/create-task.action'
import { taskKeys } from '../query-keys/task.keys'
import type { CreateTaskFormData } from '../schemas/create-task.schema'

export interface CreateTaskVariables {
    projectId: string
    formData: CreateTaskFormData
}

export const useCreateTask = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ projectId, formData }: CreateTaskVariables) =>
            createTaskAction(projectId, formData),
        onSuccess: (response, { projectId }) => {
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
