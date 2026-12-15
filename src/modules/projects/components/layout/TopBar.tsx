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
                <Separator
                    orientation="vertical"
                    className="h-7 hidden sm:block"
                />

                <UserMenu />
            </div>
        </header>
    )
}
