import {
    TASK_STATUSES,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import type { Task } from '../interfaces/task.interface'
import type {
    TaskFilters,
    TaskProgressSummary,
} from '../interfaces/task-board.interface'

export const TASK_STATUS_STYLES: Record<
    TaskStatus,
    { pill: string; dot: string }
> = {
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

export const groupTasksByStatus = (
    tasks: Task[]
): Record<TaskStatus, Task[]> => {
    const grouped: Record<TaskStatus, Task[]> = {
        pending: [],
        on_hold: [],
        in_progress: [],
        in_review: [],
        completed: [],
    }

    for (const task of tasks) {
        if (grouped[task.status]) {
            grouped[task.status].push(task)
        }
    }

    return grouped
}

export const calculateTaskProgress = (tasks: Task[]): TaskProgressSummary => {
    const total = tasks.length
    if (total === 0) {
        return { completed: 0, total: 0, percentage: 0 }
    }

    const completed = tasks.filter((task) => task.status === 'completed').length
    const percentage = Math.round((completed / total) * 100)

    return { completed, total, percentage }
}

export const filterTasks = (
    tasks: Task[],
    { search = '', status = 'all' }: TaskFilters
): Task[] => {
    const normalizedSearch = search.trim().toLowerCase()

    return tasks.filter((task) => {
        const matchesStatus = status === 'all' || task.status === status
        if (!matchesStatus) return false

        if (!normalizedSearch) return true

        const matchesName = task.name.toLowerCase().includes(normalizedSearch)
        const matchesDescription = task.description
            .toLowerCase()
            .includes(normalizedSearch)

        return matchesName || matchesDescription
    })
}

export const isTaskStatus = (value: unknown): value is TaskStatus => {
    return (
        typeof value === 'string' &&
        (TASK_STATUSES as readonly string[]).includes(value)
    )
}
