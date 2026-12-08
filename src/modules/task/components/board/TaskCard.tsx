import { Link } from 'react-router'
import { useDraggable } from '@dnd-kit/react'
import { ArrowUpRight, GripVertical, Pencil, Trash2 } from 'lucide-react'

import { TASK_STATUS_LABELS } from '@/interfaces/task-status.interface'
import { cn } from '@/lib/utils'
import type { Task } from '../../interfaces/task.interface'

interface TaskCardProps {
    task: Task
    isOverlay?: boolean
    isManager?: boolean
    onEdit?: (task: Task) => void
    onDelete?: (task: Task) => void
}

export const TaskCard = ({
    task,
    isOverlay = false,
    isManager = false,
    onEdit,
    onDelete,
}: TaskCardProps) => {
    if (isOverlay) {
        return <TaskCardContent task={task} isOverlay />
    }

    return (
        <DraggableTaskCard
            task={task}
            isManager={isManager}
            onEdit={onEdit}
            onDelete={onDelete}
        />
    )
}

const DraggableTaskCard = ({
    task,
    isManager,
    onEdit,
    onDelete,
}: {
    task: Task
    isManager: boolean
    onEdit?: (task: Task) => void
    onDelete?: (task: Task) => void
}) => {
    const { ref, handleRef, isDragging } = useDraggable({
        id: task.id,
        data: { task },
    })

    return (
        <article
            ref={ref}
            className={cn(
                'flex flex-col p-4 rounded-2xl bg-card border border-border/80 shadow-task hover:shadow-card transition-all group',
                isDragging && 'opacity-45 scale-[0.99]'
            )}
        >
            <TaskCardInner
                task={task}
                handleRef={handleRef}
                isManager={isManager}
                onEdit={onEdit}
                onDelete={onDelete}
            />
        </article>
    )
}

const TaskCardContent = ({
    task,
    isOverlay,
}: {
    task: Task
    isOverlay?: boolean
}) => (
    <article
        className={cn(
            'flex flex-col p-4 rounded-2xl bg-card border border-primary/40 shadow-popover',
            isOverlay && 'cursor-grabbing rotate-1'
        )}
    >
        <TaskCardInner task={task} isManager={false} />
    </article>
)

interface TaskCardInnerProps {
    task: Task
    handleRef?: (element: Element | null) => void
    isManager: boolean
    onEdit?: (task: Task) => void
    onDelete?: (task: Task) => void
}

const TaskCardInner = ({
    task,
    handleRef,
    isManager,
    onEdit,
    onDelete,
}: TaskCardInnerProps) => {
    const detailUrl = `/projects/${task.projectId}/tasks/${task.id}`

    return (
        <>
            <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex px-2.5 py-0.5 rounded-full bg-surface-secondary text-muted-foreground text-[11px] font-bold tracking-wide uppercase">
                    {TASK_STATUS_LABELS[task.status]}
                </span>
                <button
                    ref={handleRef}
                    type="button"
                    aria-label={`Mover tarea ${task.name}`}
                    className="p-0.5 rounded-md text-neutral-muted hover:text-foreground cursor-grab active:cursor-grabbing transition-colors"
                >
                    <GripVertical className="size-4" />
                </button>
            </div>

            <Link
                to={detailUrl}
                className="text-[14px] font-bold text-foreground leading-snug mb-1.5 hover:text-primary transition-colors line-clamp-2"
            >
                {task.name}
            </Link>

            {task.description && (
                <p className="text-[12px] text-muted-foreground leading-relaxed mb-3.5 line-clamp-2">
                    {task.description}
                </p>
            )}

            <div className="flex items-center justify-between pt-2.5 mt-auto border-t border-border/60 text-[11px] text-muted-foreground">
                <Link
                    to={detailUrl}
                    className="inline-flex items-center gap-1 font-semibold text-muted-foreground hover:text-primary transition-colors"
                >
                    <span>Ver detalle</span>
                    <ArrowUpRight className="size-3.5" />
                </Link>

                {isManager && (
                    <div className="flex items-center gap-1">
                        {onEdit && (
                            <button
                                type="button"
                                aria-label={`Editar tarea ${task.name}`}
                                onClick={() => onEdit(task)}
                                className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-secondary transition-colors cursor-pointer"
                            >
                                <Pencil className="size-3.5" />
                            </button>
                        )}
                        {onDelete && (
                            <button
                                type="button"
                                aria-label={`Eliminar tarea ${task.name}`}
                                onClick={() => onDelete(task)}
                                className="p-1 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                            >
                                <Trash2 className="size-3.5" />
                            </button>
                        )}
                    </div>
                )}
            </div>
        </>
    )
}
