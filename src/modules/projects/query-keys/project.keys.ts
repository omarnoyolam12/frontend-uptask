export const projectKeys = {
    all: ['projects'] as const,
    detail: (projectId: string) => [...projectKeys.all, projectId] as const,
    collaborators: (projectId: string) =>
        [...projectKeys.detail(projectId), 'collaborators'] as const,
    tasks: (projectId: string) =>
        [...projectKeys.detail(projectId), 'tasks'] as const,
    tasksByStatus: (projectId: string, status: string) =>
        [...projectKeys.tasks(projectId), { status }] as const,
    taskDetail: (projectId: string, taskId: string) =>
        [...projectKeys.tasks(projectId), taskId] as const,
    taskNotes: (projectId: string, taskId: string) =>
        [...projectKeys.taskDetail(projectId, taskId), 'notes'] as const,
}
