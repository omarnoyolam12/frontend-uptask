export const userKeys = {
    all: ['users'] as const,
    search: (q: string) => [...userKeys.all, 'search', q] as const,
}
