import { useQuery } from '@tanstack/react-query'

import { getTasksAction } from '../actions/get-tasks.action'
import { taskKeys } from '../query-keys/task.keys'

export const useTasks = (projectId?: string) => {
    return useQuery({
        queryKey: taskKeys.all(projectId ?? ''),
        queryFn: async () => {
            const { data } = await getTasksAction(projectId!)
            return data
        },
        enabled: Boolean(projectId),
    })
}
