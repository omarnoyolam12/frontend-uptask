export const formatShortDate = (
    date: Date | string,
    options?: { includeYear?: boolean }
): string => {
    const parsed = new Date(date)
    if (Number.isNaN(parsed.getTime())) return ''
    return new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
        ...(options?.includeYear && { year: 'numeric' }),
    }).format(parsed)
}
