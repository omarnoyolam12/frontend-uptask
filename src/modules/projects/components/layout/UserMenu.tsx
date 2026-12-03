import { ChevronDown, LogOut, User as UserIcon } from 'lucide-react'
import { useNavigate } from 'react-router'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useLogout } from '@/modules/auth/hooks/useLogout'
import { useAuthStore } from '@/modules/auth/store/auth.store'

import { getInitials } from '../../utils/navigation.config'

export const UserMenu = () => {
    const navigate = useNavigate()
    const user = useAuthStore((state) => state.user)
    const { mutate: logout, isPending: isLoggingOut } = useLogout()

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-3 pl-1 cursor-pointer group outline-none">
                <Avatar className="size-10 ring-2 ring-border/80 group-hover:ring-primary/40 transition-all">
                    <AvatarImage
                        src={user?.avatarUrl}
                        alt={user?.name ?? 'Usuario'}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                        {getInitials(user?.name)}
                    </AvatarFallback>
                </Avatar>
                <div className="hidden md:flex flex-col text-left">
                    <span className="text-[14px] font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                        {user?.name ?? 'Usuario'}
                    </span>
                    <span className="text-[12px] text-muted-foreground leading-tight mt-0.5">
                        {user?.email ?? ''}
                    </span>
                </div>
                <ChevronDown className="size-4 text-muted-foreground group-hover:text-foreground transition-colors" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuGroup>
                    <DropdownMenuLabel>Mi cuenta</DropdownMenuLabel>
                    <DropdownMenuItem onClick={() => navigate('/profile')}>
                        <UserIcon />
                        <span>Perfil</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    variant="destructive"
                    disabled={isLoggingOut}
                    onClick={() => logout()}
                >
                    <LogOut />
                    <span>Cerrar sesión</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
