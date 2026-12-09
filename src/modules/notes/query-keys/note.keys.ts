export const noteKeys = {
    all: (projectId: string, taskId: string) =>
        ['projects', projectId, 'tasks', taskId, 'notes'] as const,
}
