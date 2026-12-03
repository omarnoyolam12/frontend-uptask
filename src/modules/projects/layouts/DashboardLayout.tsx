import { Outlet } from 'react-router'

import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'

import { AppSidebar } from '../components/layout/AppSidebar'
import { TopBar } from '../components/layout/TopBar'

export const DashboardLayout = () => {
    return (
        <SidebarProvider className="h-screen overflow-hidden bg-background antialiased">
            <AppSidebar />
            <SidebarInset className="flex-1 flex flex-col min-w-0 bg-background">
                <TopBar />
                <main className="flex-1 overflow-y-auto px-6 lg:px-9 py-7">
                    <Outlet />
                </main>
            </SidebarInset>
        </SidebarProvider>
    )
}
