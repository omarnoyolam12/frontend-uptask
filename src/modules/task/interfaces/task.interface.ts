import type { TaskStatus } from '@/interfaces/task-status.interface'

export interface Task {
    id: string
    name: string
    description: string
    status: TaskStatus
    projectId: string
    createdAt: Date
    updatedAt: Date
}
