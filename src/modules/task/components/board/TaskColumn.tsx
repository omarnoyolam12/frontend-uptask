import { useDroppable } from '@dnd-kit/react'
import { Plus } from 'lucide-react'

import {
    TASK_STATUS_LABELS,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import { cn } from '@/lib/utils'
import type { Task } from '../../interfaces/task.interface'
import { TASK_STATUS_STYLES } from '../../utils'
import { TaskCard } from './TaskCard'

interface TaskColumnProps {
    status: TaskStatus
    tasks: Task[]
    isManager?: boolean
    onCreateTask?: (status: TaskStatus) => void
    onEditTask?: (task: Task) => void
    onDeleteTask?: (task: Task) => void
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

    const styles = TASK_STATUS_STYLES[status]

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
