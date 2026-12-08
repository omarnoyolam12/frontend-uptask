import { useState } from 'react'
import {
    ArrowLeft,
    Calendar,
    Clock,
    FileText,
    Pencil,
    ShieldCheck,
    StickyNote,
    Trash2,
} from 'lucide-react'
import { Link, useParams } from 'react-router'

import { ApiError } from '@/api/api-error'

import { Button } from '@/components/ui/button'
import { useProject } from '@/modules/projects/hooks/useProject'
import { useProjectRole } from '@/modules/projects/hooks/useProjectRole'
import { formatShortDate } from '@/modules/projects/utils/format-short-date'
import { AppBreadcrumb } from '@/shared/components/AppBreadcrumb'
import {
    CreateTaskDialog,
    DeleteTaskDialog,
    TaskDetailSkeleton,
    TaskNotFound,
    TaskStatusDropdown,
} from '../components'
import { useTask } from '../hooks'

export const TaskDetailPage = () => {
    const { projectId, taskId } = useParams<{
        projectId: string
        taskId: string
    }>()

    const { data: project, isLoading: isProjectLoading } = useProject(projectId)
    const {
        data: task,
        isLoading: isTaskLoading,
        isError: isTaskError,
        error: taskError,
    } = useTask(projectId, taskId)

    const { isManager } = useProjectRole(project)

    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)

    const isTaskNotFound =
        (taskError instanceof ApiError && taskError.status === 404) ||
        (!isTaskLoading && !isTaskError && !task)

    if (isTaskNotFound || !projectId) {
        return <TaskNotFound projectId={projectId} />
    }

    if (isTaskLoading || isProjectLoading) {
        return <TaskDetailSkeleton />
    }

    if (isTaskError || !task) {
        return (
            <div className="rounded-3xl border border-destructive/30 bg-card p-8 text-center space-y-4">
                <h1 className="text-xl font-bold text-foreground">
                    Error al cargar la tarea
                </h1>
                <p className="text-sm text-muted-foreground">
                    Ocurrió un problema al obtener la información de la tarea.
                </p>
                <Link
                    to={`/projects/${projectId}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border text-foreground hover:text-primary hover:border-primary/40 rounded-xl shadow-xs transition-all text-[13px] font-semibold"
                >
                    <ArrowLeft className="size-4" />
                    <span>Volver al tablero</span>
                </Link>
            </div>
        )
    }

    const boardUrl = `/projects/${projectId}`
    const formattedDeadline = project?.deadline
        ? formatShortDate(project.deadline, { includeYear: true })
        : ''
    const formattedCreatedAt = formatShortDate(task.createdAt, {
        includeYear: true,
    })
    const formattedUpdatedAt = formatShortDate(task.updatedAt, {
        includeYear: true,
    })

    return (
        <div className="space-y-6">
            {/* Sub-header Bar: Breadcrumb & Back Action */}
            <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-col gap-2.5 min-w-0">
                    <AppBreadcrumb
                        projectName={project?.name}
                        taskName={task.name}
                    />

                    {project && (
                        <div className="flex items-center gap-3">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-card border border-border/80 rounded-full text-muted-foreground text-[12px] shadow-xs">
                                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                                <span>
                                    PROYECTO:{' '}
                                    <strong className="text-foreground font-semibold">
                                        {project.name}
                                    </strong>
                                </span>
                                {formattedDeadline && (
                                    <>
                                        <span className="text-border">/</span>
                                        <span>
                                            Entrega:{' '}
                                            <strong className="text-foreground font-semibold">
                                                {formattedDeadline}
                                            </strong>
                                        </span>
                                    </>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center gap-3 shrink-0">
                    <Link
                        to={boardUrl}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border text-foreground hover:text-primary hover:border-primary/40 hover:bg-surface-secondary rounded-xl shadow-xs transition-all text-[13px] font-semibold group"
                    >
                        <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                        <span>Volver al tablero</span>
                    </Link>
                </div>
            </section>

            {/* Main Content Grid: Task Details (7 cols) + NotesPanel Space (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Task Detail Card */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <article className="bg-card rounded-2xl border border-border/80 shadow-card p-6 sm:p-7 flex flex-col gap-6">
                        {/* Card Header: Status Selector */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/60">
                            <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-secondary border border-border/70 text-muted-foreground font-semibold text-[11px] uppercase tracking-wider">
                                Detalle de tarea
                            </span>

                            <div className="flex items-center gap-2.5">
                                <span className="text-[12px] font-medium text-muted-foreground hidden sm:inline">
                                    Estado actual:
                                </span>
                                <TaskStatusDropdown
                                    projectId={projectId}
                                    taskId={task.id}
                                    status={task.status}
                                />
                            </div>
                        </div>

                        {/* Task Name */}
                        <div className="flex flex-col gap-1.5">
                            <h1 className="text-[24px] sm:text-[28px] font-bold text-foreground tracking-tight leading-snug">
                                {task.name}
                            </h1>
                        </div>

                        {/* Task Description */}
                        <div className="flex flex-col gap-2.5">
                            <div className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
                                <FileText className="size-4.5 text-primary" />
                                <h2>Descripción de la tarea</h2>
                            </div>

                            <div className="bg-slate-50 border border-border/70 rounded-xl p-4 sm:p-5 text-[14px] text-foreground/85 leading-relaxed shadow-xs">
                                {task.description ? (
                                    <p className="whitespace-pre-wrap">
                                        {task.description}
                                    </p>
                                ) : (
                                    <p className="text-muted-foreground italic">
                                        Esta tarea no tiene descripción
                                        registrada.
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Metadata: Dates */}
                        {(formattedCreatedAt || formattedUpdatedAt) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {formattedCreatedAt && (
                                    <div className="flex flex-col gap-1 bg-slate-50 border border-border/70 rounded-xl p-4">
                                        <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                                            Fecha de creación
                                        </span>
                                        <div className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
                                            <Calendar className="size-4 text-primary" />
                                            <span>{formattedCreatedAt}</span>
                                        </div>
                                    </div>
                                )}
                                {formattedUpdatedAt && (
                                    <div className="flex flex-col gap-1 bg-slate-50 border border-border/70 rounded-xl p-4">
                                        <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider">
                                            Última actualización
                                        </span>
                                        <div className="flex items-center gap-2 text-[13px] font-semibold text-foreground">
                                            <Clock className="size-4 text-primary" />
                                            <span>{formattedUpdatedAt}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Manager Actions Bar */}
                        {isManager && (
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50 border border-border/80 rounded-xl p-4">
                                <div className="flex items-center gap-2.5">
                                    <div className="w-8 h-8 rounded-lg bg-tint-rose border border-primary/20 flex items-center justify-center text-primary shrink-0">
                                        <ShieldCheck className="size-4.5" />
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="text-[13px] font-semibold text-foreground">
                                            Permisos de Manager
                                        </span>
                                        <span className="text-[11px] text-muted-foreground">
                                            Acciones exclusivas para líderes de
                                            proyecto
                                        </span>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2.5">
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setIsEditOpen(true)}
                                        className="h-9 px-3.5 rounded-xl bg-card border-border text-foreground hover:bg-surface-secondary text-[13px] font-semibold shadow-xs gap-1.5"
                                    >
                                        <Pencil className="size-4" />
                                        <span>Editar</span>
                                    </Button>
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() => setIsDeleteOpen(true)}
                                        className="h-9 px-3.5 rounded-xl bg-card border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive text-[13px] font-semibold shadow-xs gap-1.5"
                                    >
                                        <Trash2 className="size-4" />
                                        <span>Eliminar</span>
                                    </Button>
                                </div>
                            </div>
                        )}
                    </article>
                </div>

                {/* Right Column: NotesPanel integration slot */}
                <aside className="lg:col-span-5 flex flex-col gap-6">
                    <section
                        aria-label="Notas del equipo"
                        className="bg-card rounded-2xl border border-border/80 shadow-card p-6 flex flex-col gap-4"
                    >
                        <div className="flex items-center gap-3 pb-4 border-b border-border/60">
                            <div className="w-9 h-9 rounded-xl bg-tint-rose border border-primary/20 flex items-center justify-center text-primary shrink-0">
                                <StickyNote className="size-4.5" />
                            </div>
                            <h2 className="text-[16px] font-bold text-foreground">
                                Notas del equipo
                            </h2>
                        </div>
                        <p className="text-[13px] text-muted-foreground">
                            Espacio reservado para integrar el panel de notas
                            (NotesPanel).
                        </p>
                    </section>
                </aside>
            </div>

            {isManager && (
                <>
                    <CreateTaskDialog
                        open={isEditOpen}
                        onOpenChange={setIsEditOpen}
                        projectId={projectId}
                        task={task}
                    />
                    <DeleteTaskDialog
                        open={isDeleteOpen}
                        onOpenChange={setIsDeleteOpen}
                        projectId={projectId}
                        task={task}
                    />
                </>
            )}
        </div>
    )
}
