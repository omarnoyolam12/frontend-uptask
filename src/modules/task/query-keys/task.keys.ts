export const taskKeys = {
    all: (projectId: string) => ['projects', projectId, 'tasks'] as const,
    detail: (projectId: string, taskId: string) =>
        [...taskKeys.all(projectId), taskId] as const,
    notes: (projectId: string, taskId: string) =>
        [...taskKeys.detail(projectId, taskId), 'notes'] as const,
}
