import { useState } from 'react'
import { ArrowLeft, StickyNote } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { ApiError } from '@/api/api-error'

import { useProject } from '@/modules/projects/hooks/useProject'
import { useProjectRole } from '@/modules/projects/hooks/useProjectRole'
import {
    CreateTaskDialog,
    DeleteTaskDialog,
    TaskDetailCard,
    TaskDetailHeader,
    TaskDetailSkeleton,
    TaskNotFound,
} from '../components'
import { useTask } from '../hooks'

export const TaskDetailPage = () => {
    const { projectId, taskId } = useParams<{
        projectId: string
        taskId: string
    }>()

    const { data: project, isLoading: isProjectLoading } = useProject(projectId)
    const {
        data: task,
        isLoading: isTaskLoading,
        isError: isTaskError,
        error: taskError,
    } = useTask(projectId, taskId)

    const { isManager } = useProjectRole(project)

    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)

    const isTaskNotFound =
        (taskError instanceof ApiError && taskError.status === 404) ||
        (!isTaskLoading && !isTaskError && !task)

    if (isTaskNotFound || !projectId) {
        return <TaskNotFound projectId={projectId} />
    }

    if (isTaskLoading || isProjectLoading) {
        return <TaskDetailSkeleton />
    }

    if (isTaskError || !task) {
        return (
            <div className="rounded-3xl border border-destructive/30 bg-card p-8 text-center space-y-4">
                <h1 className="text-xl font-bold text-foreground">
                    Error al cargar la tarea
                </h1>
                <p className="text-sm text-muted-foreground">
                    Ocurrió un problema al obtener la información de la tarea.
                </p>
                <Link
                    to={`/projects/${projectId}`}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-card border border-border text-foreground hover:text-primary hover:border-primary/40 rounded-xl shadow-xs transition-all text-[13px] font-semibold"
                >
                    <ArrowLeft className="size-4" />
                    <span>Volver al tablero</span>
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <TaskDetailHeader
                projectId={projectId}
                project={project}
                taskName={task.name}
            />

            {/* Main Content Grid: Task Details (7 cols) + NotesPanel Space (5 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Task Detail Card */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <TaskDetailCard
                        projectId={projectId}
                        task={task}
                        isManager={isManager}
                        onEdit={() => setIsEditOpen(true)}
                        onDelete={() => setIsDeleteOpen(true)}
                    />
                </div>

                {/* Right Column: NotesPanel integration slot */}
                <aside className="lg:col-span-5 flex flex-col gap-6">
                    <section
                        aria-label="Notas del equipo"
                        className="bg-card rounded-2xl border border-border/80 shadow-card p-6 flex flex-col gap-4"
                    >
                        <div className="flex items-center gap-3 pb-4 border-b border-border/60">
                            <div className="w-9 h-9 rounded-xl bg-tint-rose border border-primary/20 flex items-center justify-center text-primary shrink-0">
                                <StickyNote className="size-4.5" />
                            </div>
                            <h2 className="text-[16px] font-bold text-foreground">
                                Notas del equipo
                            </h2>
                        </div>
                        <p className="text-[13px] text-muted-foreground">
                            Espacio reservado para integrar el panel de notas
                            (NotesPanel).
                        </p>
                    </section>
                </aside>
            </div>

            {isManager && (
                <>
                    <CreateTaskDialog
                        open={isEditOpen}
                        onOpenChange={setIsEditOpen}
                        projectId={projectId}
                        task={task}
                    />
                    <DeleteTaskDialog
                        open={isDeleteOpen}
                        onOpenChange={setIsDeleteOpen}
                        projectId={projectId}
                        task={task}
                    />
                </>
            )}
        </div>
    )
}
