import { useMutation, useQueryClient } from '@tanstack/react-query'

import type { TaskStatus } from '@/interfaces/task-status.interface'
import { updateTaskStatusAction } from '../actions/update-task-status.action'
import type { Task } from '../interfaces/task.interface'
import { taskKeys } from '../query-keys/task.keys'

export interface UpdateTaskStatusVariables {
    projectId: string
    taskId: string
    status: TaskStatus
}

interface UpdateTaskStatusContext {
    previousTasks?: Task[]
    previousTask?: Task
}

export const useUpdateTaskStatus = () => {
    const queryClient = useQueryClient()

    return useMutation<
        Awaited<ReturnType<typeof updateTaskStatusAction>>,
        Error,
        UpdateTaskStatusVariables,
        UpdateTaskStatusContext
    >({
        mutationFn: ({ projectId, taskId, status }) =>
            updateTaskStatusAction(projectId, taskId, status),
        onMutate: async ({ projectId, taskId, status }) => {
            await queryClient.cancelQueries({
                queryKey: taskKeys.all(projectId),
            })

            const previousTasks = queryClient.getQueryData<Task[]>(
                taskKeys.all(projectId)
            )
            const previousTask = queryClient.getQueryData<Task>(
                taskKeys.detail(projectId, taskId)
            )

            queryClient.setQueryData<Task[]>(taskKeys.all(projectId), (old) =>
                old?.map((task) =>
                    task.id === taskId ? { ...task, status } : task
                )
            )
            queryClient.setQueryData<Task>(
                taskKeys.detail(projectId, taskId),
                (old) => (old ? { ...old, status } : old)
            )

            return { previousTasks, previousTask }
        },
        onError: (_error, { projectId, taskId }, context) => {
            if (context?.previousTasks !== undefined) {
                queryClient.setQueryData(
                    taskKeys.all(projectId),
                    context.previousTasks
                )
            }
            if (context?.previousTask !== undefined) {
                queryClient.setQueryData(
                    taskKeys.detail(projectId, taskId),
                    context.previousTask
                )
            }
        },
        onSettled: (_data, _error, { projectId, taskId }) => {
            queryClient.invalidateQueries({
                queryKey: taskKeys.all(projectId),
                exact: true,
            })
            queryClient.invalidateQueries({
                queryKey: taskKeys.detail(projectId, taskId),
                exact: true,
            })
        },
    })
}
