import { useMutation, useQueryClient } from '@tanstack/react-query'

import { addCollaboratorAction } from '../actions/add-collaborator.action'
import { projectKeys } from '../query-keys/project.keys'

export interface AddCollaboratorVariables {
    projectId: string
    userId: string
}

export const useAddCollaborator = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ projectId, userId }: AddCollaboratorVariables) =>
            addCollaboratorAction(projectId, userId),
        onSuccess: (_response, { projectId }) => {
            queryClient.invalidateQueries({
                queryKey: projectKeys.collaborators(projectId),
            })
        },
    })
}
