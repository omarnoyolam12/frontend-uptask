import { useQuery } from '@tanstack/react-query'

import { taskKeys } from '@/modules/task/query-keys/task.keys'
import { getNotesAction } from '../actions/get-notes.action'

export const useNotes = (projectId?: string, taskId?: string) => {
    return useQuery({
        queryKey: taskKeys.notes(projectId ?? '', taskId ?? ''),
        queryFn: async () => {
            const { data } = await getNotesAction(projectId!, taskId!)
            return data
        },
        enabled: Boolean(projectId && taskId),
    })
}
