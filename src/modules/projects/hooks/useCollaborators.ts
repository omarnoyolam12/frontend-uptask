import { useQuery } from '@tanstack/react-query'

import { getCollaboratorsAction } from '../actions/get-collaborators.action'
import { projectKeys } from '../query-keys/project.keys'

export const useCollaborators = (projectId?: string) => {
    return useQuery({
        queryKey: projectKeys.collaborators(projectId ?? ''),
        queryFn: async () => {
            const { data } = await getCollaboratorsAction(projectId!)
            return data
        },
        enabled: Boolean(projectId),
    })
}
