import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { createProjectAction } from '../actions/create-project.action'
import { projectKeys } from '../query-keys/project.keys'
import type { CreateProjectFormData } from '../schemas/create-project.schema'

export const useCreateProject = () => {
    const queryClient = useQueryClient()
    const navigate = useNavigate()

    return useMutation({
        mutationFn: (formData: CreateProjectFormData) =>
            createProjectAction(formData),
        onSuccess: (response) => {
            const project = response.data

            queryClient.setQueryData(projectKeys.detail(project.id), project)
            queryClient.invalidateQueries({
                queryKey: projectKeys.all,
                exact: true,
            })

            navigate(`/projects/${project.id}`)
        },
    })
}
