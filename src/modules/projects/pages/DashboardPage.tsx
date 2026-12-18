import { useState } from 'react'

import { AppBreadcrumb } from '@/shared/components/AppBreadcrumb'
import { ActiveProjectsSection } from '../components/dashboard/ActiveProjectsSection'
import { WelcomeHero } from '../components/dashboard/WelcomeHero'
import { CreateProjectDialog } from '../components/shared/CreateProjectDialog'

export const DashboardPage = () => {
    const [isCreateOpen, setIsCreateOpen] = useState(false)

    return (
        <div className="space-y-6">
            <AppBreadcrumb />
            <div className="space-y-8">
                <WelcomeHero onCreateProject={() => setIsCreateOpen(true)} />
                <ActiveProjectsSection
                    onCreateProject={() => setIsCreateOpen(true)}
                />
            </div>
            <CreateProjectDialog
                open={isCreateOpen}
                onOpenChange={setIsCreateOpen}
            />
        </div>
    )
}
