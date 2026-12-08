import type { TaskStatus } from '@/interfaces/task-status.interface'

export interface TaskProgressSummary {
    completed: number
    total: number
    percentage: number
}

export interface TaskFilters {
    search?: string
    status?: TaskStatus | 'all'
}
