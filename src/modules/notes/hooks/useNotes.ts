import { useQuery } from '@tanstack/react-query'

import { noteKeys } from '../query-keys/note.keys'
import { getNotesAction } from '../actions/get-notes.action'

export const useNotes = (projectId?: string, taskId?: string) => {
    return useQuery({
        queryKey: noteKeys.all(projectId ?? '', taskId ?? ''),
        queryFn: async () => {
            const { data } = await getNotesAction(projectId!, taskId!)
            return data
        },
        enabled: Boolean(projectId && taskId),
    })
}
