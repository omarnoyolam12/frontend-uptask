import { useQuery } from '@tanstack/react-query'

import { getProjectsAction } from '../actions/get-projects.action'
import { projectKeys } from '../query-keys/project.keys'

export const useProjects = () => {
    return useQuery({
        queryKey: [projectKeys.all],
        queryFn: async () => {
            const { data } = await getProjectsAction()
            return data
        },
    })
}
