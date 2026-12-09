export const formatNoteDate = (date: Date | string): string => {
    const parsed = new Date(date)
    if (Number.isNaN(parsed.getTime())) return ''

    const now = new Date()
    const startOfToday = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate()
    )
    const startOfTarget = new Date(
        parsed.getFullYear(),
        parsed.getMonth(),
        parsed.getDate()
    )
    const diffDays = Math.round(
        (startOfToday.getTime() - startOfTarget.getTime()) /
            (1000 * 60 * 60 * 24)
    )

    const time = new Intl.DateTimeFormat('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
    }).format(parsed)

    if (diffDays === 0) return `Hoy • ${time}`
    if (diffDays === 1) return `Ayer • ${time}`

    const datePart = new Intl.DateTimeFormat('es-ES', {
        day: '2-digit',
        month: 'short',
        ...(parsed.getFullYear() !== now.getFullYear() && {
            year: 'numeric',
        }),
    }).format(parsed)

    return `${datePart} • ${time}`
}

export const getAuthorInitials = (name?: string): string => {
    if (!name) return '?'
    const parts = name.trim().split(/\s+/)
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}
