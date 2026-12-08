import { useDroppable } from '@dnd-kit/react'
import { Plus } from 'lucide-react'

import {
    TASK_STATUS_LABELS,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import { cn } from '@/lib/utils'
import type { Task } from '../../interfaces/task.interface'
import { TaskCard } from './TaskCard'

interface TaskColumnProps {
    status: TaskStatus
    tasks: Task[]
    isManager?: boolean
    onCreateTask?: (status: TaskStatus) => void
    onEditTask?: (task: Task) => void
    onDeleteTask?: (task: Task) => void
}

const COLUMN_BADGE_STYLES: Record<TaskStatus, { pill: string; dot: string }> = {
    pending: {
        pill: 'bg-status-pending-bg text-status-pending-fg',
        dot: 'bg-status-pending-fg',
    },
    on_hold: {
        pill: 'bg-status-waiting-bg text-status-waiting-fg',
        dot: 'bg-status-waiting-dot',
    },
    in_progress: {
        pill: 'bg-status-progress-bg text-status-progress-fg',
        dot: 'bg-status-progress-dot',
    },
    in_review: {
        pill: 'bg-status-review-bg text-status-review-fg',
        dot: 'bg-status-review-dot',
    },
    completed: {
        pill: 'bg-status-completed-bg text-status-completed-fg',
        dot: 'bg-status-completed-dot',
    },
}

export const TaskColumn = ({
    status,
    tasks,
    isManager = false,
    onCreateTask,
    onEditTask,
    onDeleteTask,
}: TaskColumnProps) => {
    const { ref, isDropTarget } = useDroppable({
        id: status,
        data: { status },
    })

    const styles = COLUMN_BADGE_STYLES[status]

    return (
        <section
            ref={ref}
            aria-label={TASK_STATUS_LABELS[status]}
            className={cn(
                'flex flex-col p-4 rounded-[18px] bg-surface-low border border-border/70 min-h-65 transition-colors',
                isDropTarget && 'ring-2 ring-primary/40 bg-primary/5'
            )}
        >
            <div className="flex items-center justify-between pb-3.5 mb-3 border-b border-border/60">
                <div
                    className={cn(
                        'inline-flex items-center gap-2 px-3 py-1 rounded-full text-[13px] font-semibold',
                        styles.pill
                    )}
                >
                    <span className={cn('w-2 h-2 rounded-full', styles.dot)} />
                    <span>{TASK_STATUS_LABELS[status]}</span>
                    <span className="opacity-75 font-medium">
                        ({tasks.length})
                    </span>
                </div>

                {isManager && onCreateTask && (
                    <button
                        type="button"
                        onClick={() => onCreateTask(status)}
                        title={`Nueva tarea en ${TASK_STATUS_LABELS[status]}`}
                        aria-label={`Nueva tarea en ${TASK_STATUS_LABELS[status]}`}
                        className="w-7 h-7 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-card transition-colors cursor-pointer"
                    >
                        <Plus className="size-4" />
                    </button>
                )}
            </div>

            <div className="flex flex-col gap-3.5 flex-1">
                {tasks.length === 0 ? (
                    <div className="flex-1 flex items-center justify-center rounded-xl border border-dashed border-border/70 p-4 text-center">
                        <span className="text-[12px] text-muted-foreground">
                            Sin tareas
                        </span>
                    </div>
                ) : (
                    tasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            isManager={isManager}
                            onEdit={onEditTask}
                            onDelete={onDeleteTask}
                        />
                    ))
                )}
            </div>
        </section>
    )
}
