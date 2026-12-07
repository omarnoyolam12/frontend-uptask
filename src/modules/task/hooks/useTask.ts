import { useQuery } from '@tanstack/react-query'

import { ApiError } from '@/api/api-error'
import { getTaskAction } from '../actions/get-task.action'
import { taskKeys } from '../query-keys/task.keys'

export const useTask = (projectId?: string, taskId?: string) => {
    return useQuery({
        queryKey: taskKeys.detail(projectId ?? '', taskId ?? ''),
        queryFn: async () => {
            const { data } = await getTaskAction(projectId!, taskId!)
            return data
        },
        enabled: Boolean(projectId && taskId),
        retry: (failureCount, error) => {
            if (error instanceof ApiError && error.status === 404) {
                return false
            }
            return failureCount < 1
        },
    })
}
