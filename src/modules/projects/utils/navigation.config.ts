import {
    Calendar,
    FolderOpen,
    StickyNote,
    User as UserIcon,
    Users,
} from 'lucide-react'

export const NAV_ITEMS = [
    { label: 'Mis proyectos', to: '/dashboard', icon: FolderOpen },
    { label: 'Colaboradores', to: '/collaborators', icon: Users },
    { label: 'Calendario', to: '/calendar', icon: Calendar },
    { label: 'Notas de equipo', to: '/notes', icon: StickyNote },
    { label: 'Perfil', to: '/profile', icon: UserIcon },
] as const

export const ROUTE_TITLES: Record<string, string> = {
    '/dashboard': 'General',
    '/collaborators': 'Colaboradores',
    '/calendar': 'Calendario',
    '/notes': 'Notas de equipo',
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
