import { useMemo } from 'react'
import { Link } from 'react-router'
import { Calendar, CalendarClock, Pencil, Plus, Trash2 } from 'lucide-react'

import {
    TASK_STATUSES,
    TASK_STATUS_LABELS,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import { cn } from '@/lib/utils'
import { formatShortDate } from '@/modules/projects/utils/format-short-date'
import type { Task } from '../../interfaces/task.interface'
import { groupTasksByStatus, TASK_STATUS_STYLES } from '../../utils'
import { TaskStatusDropdown } from '../detail/TaskStatusDropdown'
import { TaskBoardEmpty } from './TaskBoardEmpty'

interface TaskListProps {
    tasks: Task[]
    selectedStatus?: TaskStatus | 'all'
    isManager?: boolean
    isFiltered?: boolean
    onClearFilters?: () => void
    onCreateTask?: (status?: TaskStatus) => void
    onEditTask?: (task: Task) => void
    onDeleteTask?: (task: Task) => void
}

export const TaskList = ({
    tasks,
    selectedStatus = 'all',
    isManager = false,
    isFiltered = false,
    onClearFilters,
    onCreateTask,
    onEditTask,
    onDeleteTask,
}: TaskListProps) => {
    const groupedTasks = useMemo(() => groupTasksByStatus(tasks), [tasks])

    if (tasks.length === 0) {
        return (
            <TaskBoardEmpty
                isFiltered={isFiltered}
                isManager={isManager}
                onClearFilters={onClearFilters}
                onCreateTask={onCreateTask}
            />
        )
    }

    const visibleStatuses =
        selectedStatus !== 'all'
            ? [selectedStatus]
            : isFiltered
              ? TASK_STATUSES.filter(
                    (status) => groupedTasks[status].length > 0
                )
              : TASK_STATUSES

    return (
        <div className="flex flex-col gap-6 pb-6">
            {visibleStatuses.map((status) => {
                const statusTasks = groupedTasks[status]
                const styles = TASK_STATUS_STYLES[status]

                return (
                    <section
                        key={status}
                        aria-label={TASK_STATUS_LABELS[status]}
                        className="flex flex-col gap-3"
                    >
                        <div className="flex items-center justify-between px-1">
                            <div
                                className={cn(
                                    'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-semibold',
                                    styles.pill
                                )}
                            >
                                <span
                                    className={cn(
                                        'w-2 h-2 rounded-full',
                                        styles.dot
                                    )}
                                />
                                <span>{TASK_STATUS_LABELS[status]}</span>
                                <span className="opacity-75 font-medium">
                                    ({statusTasks.length})
                                </span>
                            </div>

                            {isManager && onCreateTask && (
                                <button
                                    type="button"
                                    onClick={() => onCreateTask(status)}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-card text-[13px] font-medium transition-colors cursor-pointer"
                                >
                                    <Plus className="size-4" />
                                    <span>Agregar tarea</span>
                                </button>
                            )}
                        </div>

                        <div className="bg-card rounded-2xl border border-border/80 shadow-task overflow-hidden divide-y divide-border/70">
                            {statusTasks.length === 0 ? (
                                <div className="px-5 py-4 text-[13px] text-muted-foreground">
                                    Sin tareas en este estado
                                </div>
                            ) : (
                                statusTasks.map((task) => (
                                    <TaskListRow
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
            })}
        </div>
    )
}

interface TaskListRowProps {
    task: Task
    isManager: boolean
    onEdit?: (task: Task) => void
    onDelete?: (task: Task) => void
}

const TaskListRow = ({
    task,
    isManager,
    onEdit,
    onDelete,
}: TaskListRowProps) => {
    const detailUrl = `/projects/${task.projectId}/tasks/${task.id}`
    const isCompleted = task.status === 'completed'

    return (
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 px-5 py-4 hover:bg-surface-secondary/50 transition-colors">
            <div className="flex items-center gap-3 min-w-0 flex-1">
                <Link
                    to={detailUrl}
                    className={cn(
                        'text-[14px] font-bold truncate transition-colors',
                        isCompleted
                            ? 'text-muted-foreground line-through opacity-80 hover:text-primary'
                            : 'text-foreground hover:text-primary'
                    )}
                >
                    {task.name}
                </Link>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:gap-6 shrink-0">
                <div className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
                    <Calendar
                        aria-hidden="true"
                        className="size-3.5 text-neutral-muted"
                    />
                    <span>
                        Creada:{' '}
                        <strong className="font-medium text-foreground/80">
                            {formatShortDate(task.createdAt, {
                                includeYear: true,
                            })}
                        </strong>
                    </span>
                </div>

                <div className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
                    <CalendarClock
                        aria-hidden="true"
                        className="size-3.5 text-neutral-muted"
                    />
                    <span>
                        Editada:{' '}
                        <strong className="font-medium text-foreground/80">
                            {formatShortDate(task.updatedAt, {
                                includeYear: true,
                            })}
                        </strong>
                    </span>
                </div>

                <TaskStatusDropdown
                    projectId={task.projectId}
                    taskId={task.id}
                    status={task.status}
                />

                {isManager && (onEdit || onDelete) && (
                    <div className="flex items-center gap-1">
                        {onEdit && (
                            <button
                                type="button"
                                aria-label={`Editar tarea ${task.name}`}
                                onClick={() => onEdit(task)}
                                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-secondary transition-colors cursor-pointer"
                            >
                                <Pencil className="size-3.5" />
                            </button>
                        )}
                        {onDelete && (
                            <button
                                type="button"
                                aria-label={`Eliminar tarea ${task.name}`}
                                onClick={() => onDelete(task)}
                                className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
                            >
                                <Trash2 className="size-3.5" />
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
