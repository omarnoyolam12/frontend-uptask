import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'

import { ProjectHeader } from '../components/project/ProjectHeader'
import { CollaboratorsDialog } from '../components/shared/CollaboratorsDialog'
import { CreateProjectDialog } from '../components/shared/CreateProjectDialog'
import { DeleteProjectDialog } from '../components/shared/DeleteProjectDialog'
import { useProject } from '../hooks/useProject'

export const ProjectPage = () => {
    const { projectId } = useParams<{ projectId: string }>()
    const { data: project, isLoading, isError } = useProject(projectId)
    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isCollaboratorsOpen, setIsCollaboratorsOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)

    if (isLoading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-4 w-64" />
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                    <div className="space-y-3">
                        <Skeleton className="h-8 w-72" />
                        <Skeleton className="h-4 w-56" />
                        <Skeleton className="h-4 w-96 max-w-full" />
                    </div>
                    <div className="flex gap-2.5">
                        <Skeleton className="h-10 w-32 rounded-full" />
                        <Skeleton className="h-10 w-32 rounded-full" />
                        <Skeleton className="h-10 w-28 rounded-full" />
                    </div>
                </div>
            </div>
        )
    }

    if (isError || !project) {
        return (
            <div className="rounded-3xl border border-border bg-card p-8 text-center space-y-4">
                <h1 className="text-xl font-bold text-foreground">
                    Proyecto no encontrado
                </h1>
                <p className="text-sm text-muted-foreground">
                    No se pudo cargar la información del proyecto solicitado.
                </p>
                <Button
                    variant="outline"
                    render={<Link to="/dashboard" />}
                    className="rounded-full"
                >
                    <ArrowLeft className="size-4" />
                    <span>Volver a mis proyectos</span>
                </Button>
            </div>
        )
    }

    return (
        <div className="space-y-7">
            <ProjectHeader
                project={project}
                onCollaborators={() => setIsCollaboratorsOpen(true)}
                onEdit={() => setIsEditOpen(true)}
                onDelete={() => setIsDeleteOpen(true)}
            />
            <CollaboratorsDialog
                open={isCollaboratorsOpen}
                onOpenChange={setIsCollaboratorsOpen}
                project={project}
            />
            <CreateProjectDialog
                open={isEditOpen}
                onOpenChange={setIsEditOpen}
                project={project}
            />
            <DeleteProjectDialog
                open={isDeleteOpen}
                onOpenChange={setIsDeleteOpen}
                projectId={project.id}
            />
        </div>
    )
}
