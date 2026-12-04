import { useMemo, useState } from 'react'
import {
    ArrowRight,
    ChevronDown,
    FolderOpen,
    LayoutGrid,
    List,
    Plus,
} from 'lucide-react'
import { Link } from 'react-router'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/ui/empty'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

import { useProjects } from '../../hooks/useProjects'
import type { Project } from '../../interfaces/project.interface'
import { CreateProjectDialog } from '../shared/CreateProjectDialog'
import { DeleteProjectDialog } from '../shared/DeleteProjectDialog'
import { ProjectCard } from '../shared/ProjectCard'

type ViewMode = 'grid' | 'list'
type SortOption = 'date' | 'name'

interface ActiveProjectsSectionProps {
    onCreateProject?: () => void
}

export const ActiveProjectsSection = ({
    onCreateProject,
}: ActiveProjectsSectionProps) => {
    const { data: projects = [], isLoading, isError } = useProjects()
    const [viewMode, setViewMode] = useState<ViewMode>('grid')
    const [sortBy, setSortBy] = useState<SortOption>('date')
    const [editingProject, setEditingProject] = useState<Project | null>(null)
    const [deletingProject, setDeletingProject] = useState<Project | null>(null)

    const sortedProjects = useMemo(() => {
        const list = [...projects]
        if (sortBy === 'name') {
            return list.sort((a, b) => a.name.localeCompare(b.name, 'es'))
        }
        return list.sort(
            (a, b) =>
                new Date(b.updatedAt).getTime() -
                new Date(a.updatedAt).getTime()
        )
    }, [projects, sortBy])

    return (
        <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <h2 className="text-[20px] font-bold text-foreground tracking-tight">
                        Mis proyectos activos
                    </h2>
                    {isLoading ? (
                        <Skeleton className="h-6 w-20 rounded-full" />
                    ) : (
                        <Badge
                            variant="secondary"
                            className="h-auto px-2.5 py-0.5 bg-accent text-muted-foreground text-[12px] font-semibold"
                        >
                            {projects.length}{' '}
                            {projects.length === 1 ? 'activo' : 'activos'}
                        </Badge>
                    )}
                </div>

                <div className="flex items-center gap-4">
                    <div className="inline-flex items-center bg-surface-secondary p-1 rounded-xl border border-border/60">
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            aria-label="Vista cuadrícula"
                            onClick={() => setViewMode('grid')}
                            className={cn(
                                'rounded-lg transition-colors',
                                viewMode === 'grid'
                                    ? 'bg-card text-foreground shadow-xs hover:bg-card'
                                    : 'text-muted-foreground hover:text-foreground'
                            )}
                        >
                            <LayoutGrid className="size-4" />
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            aria-label="Vista lista"
                            onClick={() => setViewMode('list')}
                            className={cn(
                                'rounded-lg transition-colors',
                                viewMode === 'list'
                                    ? 'bg-card text-foreground shadow-xs hover:bg-card'
                                    : 'text-muted-foreground hover:text-foreground'
                            )}
                        >
                            <List className="size-4" />
                        </Button>
                    </div>

                    <DropdownMenu>
                        <DropdownMenuTrigger className="hidden sm:flex h-9 px-3 rounded-xl bg-surface-secondary text-muted-foreground hover:text-foreground text-[13px] font-medium items-center gap-1.5 border border-border/60 transition-colors outline-none cursor-pointer">
                            <span>
                                Ordenar por:{' '}
                                {sortBy === 'date' ? 'Fecha' : 'Nombre'}
                            </span>
                            <ChevronDown className="size-4" />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem onClick={() => setSortBy('date')}>
                                Fecha
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setSortBy('name')}>
                                Nombre
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <Link
                        to="/projects"
                        className="group inline-flex items-center gap-1 text-[14px] font-semibold text-primary hover:text-primary-container transition-colors"
                    >
                        <span>Ver todos</span>
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                </div>
            </div>

            {isLoading && (
                <div
                    className={cn(
                        viewMode === 'grid'
                            ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                            : 'flex flex-col gap-4'
                    )}
                >
                    {Array.from({ length: 3 }).map((_, index) => (
                        <div
                            key={index}
                            className="rounded-card border border-border bg-card p-6 flex flex-col justify-between gap-5 shadow-card"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-3">
                                    <Skeleton className="h-6 w-24 rounded-full" />
                                    <Skeleton className="size-6 rounded-full" />
                                </div>
                                <Skeleton className="h-3.5 w-28 mb-2" />
                                <Skeleton className="h-5 w-3/4 mb-3" />
                                <Skeleton className="h-4 w-full mb-1.5" />
                                <Skeleton className="h-4 w-2/3" />
                            </div>
                            <div className="pt-5 border-t border-border/80 flex items-center justify-between">
                                <Skeleton className="h-4 w-28" />
                                <Skeleton className="h-5 w-16 rounded-full" />
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isError && (
                <div className="rounded-card border border-destructive/20 bg-card p-6 text-center text-sm text-destructive">
                    Ocurrió un error al cargar tus proyectos. Intenta
                    nuevamente.
                </div>
            )}

            {!isLoading && !isError && sortedProjects.length === 0 && (
                <Empty className="bg-card border border-border rounded-card py-12">
                    <EmptyHeader>
                        <EmptyMedia variant="icon">
                            <FolderOpen />
                        </EmptyMedia>
                        <EmptyTitle>No tienes proyectos activos</EmptyTitle>
                        <EmptyDescription>
                            Crea tu primer proyecto para comenzar a organizar
                            tareas y colaborar con tu equipo.
                        </EmptyDescription>
                    </EmptyHeader>
                    <EmptyContent>
                        <Button
                            type="button"
                            onClick={onCreateProject}
                            className="rounded-full bg-primary hover:bg-primary-container text-primary-foreground font-semibold gap-2"
                        >
                            <Plus className="size-4" />
                            <span>Crear proyecto</span>
                        </Button>
                    </EmptyContent>
                </Empty>
            )}

            {!isLoading && !isError && sortedProjects.length > 0 && (
                <div
                    className={cn(
                        viewMode === 'grid'
                            ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6'
                            : 'flex flex-col gap-4'
                    )}
                >
                    {sortedProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onEdit={setEditingProject}
                            onDelete={setDeletingProject}
                        />
                    ))}
                </div>
            )}

            <CreateProjectDialog
                open={Boolean(editingProject)}
                onOpenChange={(open) => {
                    if (!open) setEditingProject(null)
                }}
                project={editingProject ?? undefined}
            />
            <DeleteProjectDialog
                open={Boolean(deletingProject)}
                onOpenChange={(open) => {
                    if (!open) setDeletingProject(null)
                }}
                projectId={deletingProject?.id}
            />
        </section>
    )
}
