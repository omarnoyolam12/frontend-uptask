import { useQuery } from '@tanstack/react-query'

import { ApiError } from '@/api/api-error'
import { getProjectAction } from '../actions/get-project.action'
import { projectKeys } from '../query-keys/project.keys'

export const useProject = (projectId?: string) => {
    return useQuery({
        queryKey: projectKeys.detail(projectId ?? ''),
        queryFn: async () => {
            const { data } = await getProjectAction(projectId!)
            return data
        },
        enabled: Boolean(projectId),
        retry: (failureCount, error) => {
            if (error instanceof ApiError && error.status === 404) {
                return false
            }
            return failureCount < 1
        },
    })
}
