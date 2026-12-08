import { Fragment } from 'react'
import { Link, useLocation, useParams } from 'react-router'

import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { cn } from '@/lib/utils'
import { getSectionTitle } from '@/modules/projects/utils/navigation.config'

export interface BreadcrumbSegment {
    label: string
    to?: string
}

interface AppBreadcrumbProps {
    items?: BreadcrumbSegment[]
    projectName?: string
    taskName?: string
    className?: string
}

const buildBreadcrumbItems = ({
    pathname,
    projectId,
    taskId,
    projectName,
    taskName,
}: {
    pathname: string
    projectId?: string
    taskId?: string
    projectName?: string
    taskName?: string
}): BreadcrumbSegment[] => {
    if (projectId && pathname.startsWith('/projects/')) {
        const items: BreadcrumbSegment[] = [
            { label: 'Proyectos', to: '/dashboard' },
        ]

        if (taskId) {
            items.push({
                label: projectName ?? 'Proyecto',
                to: `/projects/${projectId}`,
            })
            items.push({ label: taskName ?? 'Tarea' })
            return items
        }

        items.push({ label: projectName ?? 'Proyecto' })
        return items
    }

    return [{ label: getSectionTitle(pathname) }]
}

export const AppBreadcrumb = ({
    items,
    projectName,
    taskName,
    className,
}: AppBreadcrumbProps) => {
    const { pathname } = useLocation()
    const { projectId, taskId } = useParams<{
        projectId?: string
        taskId?: string
    }>()

    const resolvedItems =
        items ??
        buildBreadcrumbItems({
            pathname,
            projectId,
            taskId,
            projectName,
            taskName,
        })

    return (
        <Breadcrumb className={className}>
            <BreadcrumbList className="text-[13px] font-medium">
                {resolvedItems.map((item, index) => {
                    const isLast = index === resolvedItems.length - 1

                    return (
                        <Fragment key={`${item.label}-${index}`}>
                            {index > 0 && <BreadcrumbSeparator />}
                            <BreadcrumbItem>
                                {!isLast && item.to ? (
                                    <BreadcrumbLink
                                        render={<Link to={item.to} />}
                                        className={cn(
                                            'text-muted-foreground hover:text-primary transition-colors',
                                            index >= 1 &&
                                                'text-foreground/80 truncate max-w-48 sm:max-w-none'
                                        )}
                                    >
                                        {item.label}
                                    </BreadcrumbLink>
                                ) : (
                                    <BreadcrumbPage className="font-semibold text-foreground truncate max-w-60 md:max-w-none">
                                        {item.label}
                                    </BreadcrumbPage>
                                )}
                            </BreadcrumbItem>
                        </Fragment>
                    )
                })}
            </BreadcrumbList>
        </Breadcrumb>
    )
}
