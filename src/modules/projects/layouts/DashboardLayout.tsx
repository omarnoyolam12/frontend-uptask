import type { CSSProperties } from 'react'
import { Outlet } from 'react-router'

import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'

import { AppSidebar } from '../components/layout/AppSidebar'
import { TopBar } from '../components/layout/TopBar'

const SIDEBAR_STYLE = {
    '--sidebar-width': '15.5rem',
    '--sidebar-width-icon': '4.5rem',
} as CSSProperties

export const DashboardLayout = () => {
    return (
        <SidebarProvider
            style={SIDEBAR_STYLE}
            className="h-svh min-h-0 overflow-hidden bg-background antialiased"
        >
            <AppSidebar />
            <SidebarInset className="flex-1 flex flex-col min-w-0 min-h-0 h-full overflow-hidden bg-background">
                <TopBar />
                <div className="flex-1 min-h-0 overflow-y-auto px-6 lg:px-9 py-7">
                    <Outlet />
                </div>
            </SidebarInset>
        </SidebarProvider>
    )
}
