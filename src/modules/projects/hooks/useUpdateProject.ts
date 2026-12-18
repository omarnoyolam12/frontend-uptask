import { useMutation, useQueryClient } from '@tanstack/react-query'

import { updateProjectAction } from '../actions/update-project.action'
import { projectKeys } from '../query-keys/project.keys'
import type { UpdateProjectFormData } from '../schemas/update-project.schema'

export interface UpdateProjectVariables {
    projectId: string
    formData: UpdateProjectFormData
}

export const useUpdateProject = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ projectId, formData }: UpdateProjectVariables) =>
            updateProjectAction(projectId, formData),
        onSuccess: (response, { projectId }) => {
            queryClient.setQueryData(
                projectKeys.detail(projectId),
                response.data
            )
            queryClient.invalidateQueries({
                queryKey: projectKeys.detail(projectId),
                exact: true,
            })
            queryClient.invalidateQueries({
                queryKey: projectKeys.all,
                exact: true,
            })
        },
    })
}
