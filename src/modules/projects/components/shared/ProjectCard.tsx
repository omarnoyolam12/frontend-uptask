import {
    Clock,
    ExternalLink,
    MoreHorizontal,
    Pencil,
    Trash2,
    Users,
} from 'lucide-react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

import { useProjectRole } from '../../hooks/useProjectRole'
import type { Project } from '../../interfaces/project.interface'
import { CollaboratorAvatarGroup } from './CollaboratorAvatarGroup'

interface ProjectCardProps {
    project: Project
    onEdit?: (project: Project) => void
    onDelete?: (project: Project) => void
}

function formatShortDate(date: Date | string): string {
    const parsed = new Date(date)
    if (Number.isNaN(parsed.getTime())) return ''
    return new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
    }).format(parsed)
}

export const ProjectCard = ({
    project,
    onEdit,
    onDelete,
}: ProjectCardProps) => {
    const { isManager } = useProjectRole(project)
    const formattedDate = formatShortDate(project.updatedAt)
    const collaboratorsCount = project.collaboratorIds.length

    return (
        <Card
            className={cn(
                'rounded-card p-6 border border-border bg-card flex flex-col justify-between gap-0 shadow-card hover:shadow-stage transition-all duration-200 group',
                isManager
                    ? 'hover:border-primary/30'
                    : 'hover:border-status-progress-dot/30'
            )}
        >
            <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                    <Badge
                        variant="secondary"
                        className={cn(
                            'h-auto px-2.5 py-1 gap-1.5 text-[11px] font-semibold',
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

                    <DropdownMenu>
                        <DropdownMenuTrigger
                            aria-label="Opciones del proyecto"
                            className="text-muted-foreground hover:text-foreground cursor-pointer rounded-full p-1 transition-colors outline-none"
                        >
                            <MoreHorizontal className="size-4.5" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem
                                render={<Link to={`/projects/${project.id}`} />}
                            >
                                <ExternalLink />
                                <span>Ver proyecto</span>
                            </DropdownMenuItem>
                            {isManager && (
                                <>
                                    <DropdownMenuItem
                                        onClick={() => onEdit?.(project)}
                                    >
                                        <Pencil />
                                        <span>Editar</span>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        variant="destructive"
                                        onClick={() => onDelete?.(project)}
                                    >
                                        <Trash2 />
                                        <span>Eliminar</span>
                                    </DropdownMenuItem>
                                </>
                            )}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block mb-1">
                    {project.client}
                </span>

                <Link
                    to={`/projects/${project.id}`}
                    className={cn(
                        'block text-[18px] font-bold text-foreground transition-colors leading-snug',
                        isManager
                            ? 'group-hover:text-primary'
                            : 'group-hover:text-status-progress-fg'
                    )}
                >
                    {project.name}
                </Link>

                {project.description && (
                    <p className="text-[14px] text-muted-foreground mt-2.5 line-clamp-2 leading-relaxed">
                        {project.description}
                    </p>
                )}
            </div>

            <div className="pt-5 mt-5 border-t border-border/80 flex items-center justify-between text-[12px]">
                <CollaboratorAvatarGroup
                    projectId={project.id}
                    managerId={project.managerId}
                    maxVisible={3}
                    emptyFallback={
                        <span className="text-muted-foreground flex items-center gap-1.5 font-medium">
                            <Users className="size-4" />
                            Sin colaboradores
                        </span>
                    }
                />

                <div className="flex items-center gap-2.5">
                    {collaboratorsCount > 0 && (
                        <span className="text-muted-foreground flex items-center gap-1 font-medium">
                            <Users className="size-3.5" />
                            {collaboratorsCount}
                        </span>
                    )}
                    {formattedDate && (
                        <Badge
                            variant="secondary"
                            className="h-auto px-2.5 py-0.5 bg-surface-secondary text-foreground/80 font-semibold"
                        >
                            <Clock className="size-3.5 text-primary" />
                            {formattedDate}
                        </Badge>
                    )}
                </div>
            </div>
        </Card>
    )
}
