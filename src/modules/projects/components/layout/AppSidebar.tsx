import { CheckCircle2, HelpCircle } from 'lucide-react'
import { Link, useLocation } from 'react-router'

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar'
import { useIsMobile } from '@/hooks/use-mobile'

import { NAV_ITEMS } from '../../utils/navigation.config'

export const AppSidebar = () => {
    const isMobile = useIsMobile()
    const { pathname } = useLocation()

    return (
        <Sidebar
            collapsible={isMobile ? 'offcanvas' : 'none'}
            className="w-60 lg:w-65 shrink-0 border-r border-sidebar-border bg-sidebar select-none"
        >
            <SidebarHeader className="h-20 px-6 flex-row items-center border-b border-sidebar-border/60">
                <Link to="/dashboard" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-linear-to-tr from-primary to-primary/80 flex items-center justify-center text-primary-foreground shadow-md shadow-primary/25">
                        <CheckCircle2 className="size-5 stroke-[2.25]" />
                    </div>
                    <span className="text-[22px] font-bold tracking-tight text-sidebar-foreground group-hover:text-primary transition-colors">
                        UpTask<span className="text-primary">.</span>
                    </span>
                </Link>
            </SidebarHeader>

            <SidebarContent className="px-4 py-6">
                <SidebarMenu className="gap-1.5">
                    {NAV_ITEMS.map((item) => {
                        const Icon = item.icon
                        const isActive =
                            pathname === item.to ||
                            pathname.startsWith(`${item.to}/`)

                        return (
                            <SidebarMenuItem key={item.to}>
                                <SidebarMenuButton
                                    isActive={isActive}
                                    render={<Link to={item.to} />}
                                    className="h-11 px-4 rounded-2xl gap-3.5 text-[14px] font-medium text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-surface-secondary data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground data-active:font-semibold data-active:shadow-xs transition-all [&_svg]:size-5"
                                >
                                    <Icon />
                                    <span>{item.label}</span>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        )
                    })}
                </SidebarMenu>
            </SidebarContent>

            <SidebarFooter className="p-4 border-t border-sidebar-border/70">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton
                            render={<Link to="/dashboard" />}
                            className="h-11 px-4 rounded-2xl gap-3.5 text-[14px] font-medium text-muted-foreground hover:text-sidebar-foreground hover:bg-surface-secondary transition-colors [&_svg]:size-5"
                        >
                            <HelpCircle />
                            <span>Ayuda y soporte</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>
        </Sidebar>
    )
}
