export const formatMemberSince = (date: Date | string): string => {
    const parsed = new Date(date)
    if (Number.isNaN(parsed.getTime())) return ''
    return new Intl.DateTimeFormat('es-ES', {
        month: 'long',
        year: 'numeric',
    }).format(parsed)
}
