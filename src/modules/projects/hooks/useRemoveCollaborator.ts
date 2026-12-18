import { useMutation, useQueryClient } from '@tanstack/react-query'

import { removeCollaboratorAction } from '../actions/remove-collaborator.action'
import type { Project } from '../interfaces/project.interface'
import { projectKeys } from '../query-keys/project.keys'

export interface RemoveCollaboratorVariables {
    projectId: string
    userId: string
}

export const useRemoveCollaborator = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ projectId, userId }: RemoveCollaboratorVariables) =>
            removeCollaboratorAction(projectId, userId),
        onSuccess: (_response, { projectId, userId }) => {
            queryClient.setQueryData<Project>(
                projectKeys.detail(projectId),
                (old) =>
                    old
                        ? {
                              ...old,
                              collaboratorIds: old.collaboratorIds.filter(
                                  (id) => id !== userId
                              ),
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
