import { Building2, CalendarCheck, Pencil, Trash2, Users } from 'lucide-react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import { useProjectRole } from '../../hooks/useProjectRole'
import type { Project } from '../../interfaces/project.interface'
import { formatShortDate } from '../../utils/format-short-date'
import { CollaboratorAvatarGroup } from '../shared/CollaboratorAvatarGroup'

interface ProjectHeaderProps {
    project: Project
    onEdit?: () => void
    onCollaborators?: () => void
    onDelete?: () => void
}

export const ProjectHeader = ({
    project,
    onEdit,
    onCollaborators,
    onDelete,
}: ProjectHeaderProps) => {
    const { isManager } = useProjectRole(project)
    const collaboratorsCount = project.collaboratorIds.length
    const formattedDeadline = project.deadline
        ? formatShortDate(project.deadline, { includeYear: true })
        : ''

    return (
        <section className="flex flex-col gap-4">
            <Breadcrumb>
                <BreadcrumbList className="text-[13px] font-medium">
                    <BreadcrumbItem>
                        <BreadcrumbLink
                            render={<Link to="/dashboard" />}
                            className="text-muted-foreground hover:text-foreground"
                        >
                            Espacio de trabajo
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink
                            render={<Link to="/dashboard" />}
                            className="text-muted-foreground hover:text-foreground"
                        >
                            Proyectos
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage className="font-semibold text-foreground">
                            {project.name}
                        </BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 pb-2">
                <div className="flex flex-col gap-2.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                        <h1 className="text-[26px] lg:text-[28px] font-bold text-foreground tracking-tight">
                            {project.name}
                        </h1>
                        <Badge
                            variant="secondary"
                            className={cn(
                                'h-auto px-3 py-0.5 gap-1.5 text-[12px] font-bold tracking-wide uppercase',
                                isManager
                                    ? 'bg-tint-rose text-primary'
                                    : 'bg-tint-blue text-status-progress-fg'
                            )}
                        >
                            <span
                                className={cn(
                                    'w-1.5 h-1.5 rounded-full',
                                    isManager
                                        ? 'bg-primary'
                                        : 'bg-status-progress-dot'
                                )}
                            />
                            {isManager ? 'Manager' : 'Colaborador'}
                        </Badge>
                    </div>

                    <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-[14px] text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                            <Building2 className="size-4.5" />
                            <span>
                                Cliente:{' '}
                                <strong className="text-foreground font-semibold">
                                    {project.client}
                                </strong>
                            </span>
                        </div>
                        {formattedDeadline && (
                            <>
                                <span aria-hidden="true">•</span>
                                <div className="flex items-center gap-1.5">
                                    <CalendarCheck className="size-4.5" />
                                    <span>
                                        Entrega estimada:{' '}
                                        <strong className="text-foreground font-semibold">
                                            {formattedDeadline}
                                        </strong>
                                    </span>
                                </div>
                            </>
                        )}
                        <span aria-hidden="true">•</span>
                        <div className="flex items-center gap-2">
                            <CollaboratorAvatarGroup
                                projectId={project.id}
                                managerId={project.managerId}
                                maxVisible={4}
                            />
                            <span className="text-[13px] font-medium">
                                {collaboratorsCount}{' '}
                                {collaboratorsCount === 1
                                    ? 'colaborador'
                                    : 'colaboradores'}
                            </span>
                        </div>
                    </div>

                    {project.description && (
                        <p className="text-[14px] lg:text-[15px] text-muted-foreground leading-relaxed max-w-3xl">
                            {project.description}
                        </p>
                    )}
                </div>

                {isManager && (
                    <div className="flex items-center flex-wrap gap-2.5 shrink-0">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onCollaborators}
                            className="h-10 px-4 rounded-full bg-card text-foreground text-[13px] font-semibold border-border shadow-xs hover:bg-surface-secondary gap-2"
                        >
                            <Users className="size-4 text-muted-foreground" />
                            <span>Colaboradores</span>
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onEdit}
                            className="h-10 px-4 rounded-full bg-card text-foreground text-[13px] font-semibold border-border shadow-xs hover:bg-surface-secondary gap-2"
                        >
                            <Pencil className="size-4 text-muted-foreground" />
                            <span>Editar proyecto</span>
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onDelete}
                            className="h-10 px-4 rounded-full bg-card text-destructive text-[13px] font-semibold border-destructive/30 shadow-xs hover:bg-destructive/10 hover:text-destructive gap-2"
                        >
                            <Trash2 className="size-4" />
                            <span>Eliminar</span>
                        </Button>
                    </div>
                )}
            </div>
        </section>
    )
}
