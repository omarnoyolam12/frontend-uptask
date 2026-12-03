import { useMutation, useQueryClient } from '@tanstack/react-query'

import { addCollaboratorAction } from '../actions/add-collaborator.action'
import type { Project } from '../interfaces/project.interface'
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
        onSuccess: (_response, { projectId, userId }) => {
            queryClient.setQueryData<Project>(
                projectKeys.detail(projectId),
                (old) =>
                    old && !old.collaboratorIds.includes(userId)
                        ? {
                              ...old,
                              collaboratorIds: [...old.collaboratorIds, userId],
                          }
                        : old
            )
            queryClient.invalidateQueries({
                queryKey: projectKeys.collaborators(projectId),
            })
            queryClient.invalidateQueries({
                queryKey: projectKeys.all,
                exact: true,
            })
        },
    })
}
