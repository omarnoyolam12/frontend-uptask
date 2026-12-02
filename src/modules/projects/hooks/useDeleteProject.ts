import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { deleteProjectAction } from '../actions/delete-project.action'
import { projectKeys } from '../query-keys/project.keys'
import type { DeleteProjectFormData } from '../schemas/delete-project.schema'

export interface DeleteProjectVariables {
    projectId: string
    formData: DeleteProjectFormData
}

export const useDeleteProject = () => {
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    return useMutation({
        mutationFn: ({ projectId, formData }: DeleteProjectVariables) =>
            deleteProjectAction(projectId, formData),
        onSuccess: (_response, { projectId }) => {
            queryClient.removeQueries({
                queryKey: projectKeys.detail(projectId),
            })
            queryClient.invalidateQueries({ queryKey: projectKeys.all })
            navigate('/projects')
        },
    })
}
