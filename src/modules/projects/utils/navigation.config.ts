import { FolderOpen, User as UserIcon } from 'lucide-react'

export const NAV_ITEMS = [
    {
        label: 'Mis proyectos',
        to: '/dashboard',
        icon: FolderOpen,
        matchPrefixes: ['/dashboard', '/projects'],
    },
    {
        label: 'Perfil',
        to: '/profile',
        icon: UserIcon,
        matchPrefixes: ['/profile'],
    },
] as const

export const ROUTE_TITLES: Record<string, string> = {
    '/dashboard': 'General',
    '/profile': 'Perfil',
}

export function getSectionTitle(pathname: string): string {
    return ROUTE_TITLES[pathname] ?? 'General'
}

export function getInitials(name?: string): string {
    if (!name) return 'UT'
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() ?? '')
        .join('')
}
