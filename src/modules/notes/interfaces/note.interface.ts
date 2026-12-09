import type { UserSummary } from '@/interfaces/user-summary.interface'

export interface Note {
    id: string
    content: string
    taskId: string
    projectId: string
    author: UserSummary
    createdAt: Date
    updatedAt: Date
}
