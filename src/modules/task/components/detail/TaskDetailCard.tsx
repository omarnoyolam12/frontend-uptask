import {
    Calendar,
    Clock,
    FileText,
    Pencil,
    ShieldCheck,
    Trash2,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import { formatShortDate } from '@/modules/projects/utils/format-short-date'
import type { Task } from '../../interfaces/task.interface'
import { TaskStatusDropdown } from './TaskStatusDropdown'

interface TaskDetailCardProps {
    projectId: string
    task: Task
    isManager: boolean
    onEdit: () => void
    onDelete: () => void
}

export const TaskDetailCard = ({
    projectId,
    task,
    isManager,
    onEdit,
    onDelete,
}: TaskDetailCardProps) => {
    const formattedCreatedAt = formatShortDate(task.createdAt, {
        includeYear: true,
    })
    const formattedUpdatedAt = formatShortDate(task.updatedAt, {
        includeYear: true,
    })

    return (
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
                            Esta tarea no tiene descripción registrada.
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
                                Acciones exclusivas para líderes de proyecto
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onEdit}
                            className="h-9 px-3.5 rounded-xl bg-card border-border text-foreground hover:bg-surface-secondary text-[13px] font-semibold shadow-xs gap-1.5"
                        >
                            <Pencil className="size-4" />
                            <span>Editar</span>
                        </Button>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onDelete}
                            className="h-9 px-3.5 rounded-xl bg-card border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive text-[13px] font-semibold shadow-xs gap-1.5"
                        >
                            <Trash2 className="size-4" />
                            <span>Eliminar</span>
                        </Button>
                    </div>
                </div>
            )}
        </article>
    )
}
