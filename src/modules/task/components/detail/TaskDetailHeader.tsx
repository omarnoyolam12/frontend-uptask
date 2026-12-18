import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import type { Project } from '@/modules/projects/interfaces/project.interface'
import { formatShortDate } from '@/modules/projects/utils/format-short-date'
import { AppBreadcrumb } from '@/shared/components/AppBreadcrumb'

interface TaskDetailHeaderProps {
    projectId: string
    project?: Project
    taskName: string
}

export const TaskDetailHeader = ({
    projectId,
    project,
    taskName,
}: TaskDetailHeaderProps) => {
    const boardUrl = `/projects/${projectId}`
    const formattedDeadline = project?.deadline
        ? formatShortDate(project.deadline, { includeYear: true })
        : ''

    return (
        <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col gap-2.5 min-w-0">
                <AppBreadcrumb
                    projectName={project?.name}
                    taskName={taskName}
                />

                {project && (
                    <div className="flex items-center gap-3">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-card border border-border/80 rounded-full text-muted-foreground text-[12px] shadow-xs">
                            <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                            <span>
                                PROYECTO:{' '}
                                <strong className="text-foreground font-semibold">
                                    {project.name}
                                </strong>
                            </span>
                            {formattedDeadline && (
                                <>
                                    <span className="text-border">/</span>
                                    <span>
                                        Entrega:{' '}
                                        <strong className="text-foreground font-semibold">
                                            {formattedDeadline}
                                        </strong>
                                    </span>
                                </>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
                <Link
                    to={boardUrl}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border text-foreground hover:text-primary hover:border-primary/40 hover:bg-surface-secondary rounded-xl shadow-xs transition-all text-[13px] font-semibold group"
                >
                    <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                    <span>Volver al tablero</span>
                </Link>
            </div>
        </section>
    )
}
