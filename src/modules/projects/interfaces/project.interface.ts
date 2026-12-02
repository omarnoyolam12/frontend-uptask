export interface Project {
    id: string
    name: string
    client: string
    description?: string
    managerId: string
    collaboratorIds: string[]
    createdAt: Date
    updatedAt: Date
}
