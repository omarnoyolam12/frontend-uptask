import { Bell, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'

import { UserMenu } from './UserMenu'

export const TopBar = () => {
    return (
        <header className="h-20 px-6 lg:px-9 flex items-center justify-between border-b border-border/80 bg-card shrink-0">
            <div className="flex items-center gap-3">
                <SidebarTrigger
                    aria-label="Alternar barra lateral"
                    className="size-9 rounded-xl text-foreground/70 hover:text-foreground hover:bg-surface-secondary"
                />
            </div>

            <div className="flex items-center gap-4 lg:gap-6">
                <div className="relative hidden sm:block">
                    <Search className="size-4.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                    <Input
                        type="search"
                        placeholder="Buscar tareas, proyectos o miembros..."
                        className="w-64 lg:w-80 h-10 pl-10 pr-4 rounded-xl bg-surface-secondary text-foreground placeholder:text-muted-foreground text-[13px] border border-transparent focus-visible:border-primary focus-visible:bg-card focus-visible:ring-0"
                    />
                </div>

                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Notificaciones"
                    className="w-10 h-10 rounded-xl text-foreground/70 hover:text-foreground hover:bg-surface-secondary relative"
                >
                    <Bell className="size-5" />
                    <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-primary ring-2 ring-card" />
                </Button>

                <Separator
                    orientation="vertical"
                    className="h-7 hidden sm:block"
                />

                <UserMenu />
            </div>
        </header>
    )
}
