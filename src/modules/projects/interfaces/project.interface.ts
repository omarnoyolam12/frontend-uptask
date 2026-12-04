export interface Project {
    id: string
    name: string
    client: string
    description?: string
    deadline?: Date
    managerId: string
    collaboratorIds: string[]
    createdAt: Date
    updatedAt: Date
}
