import { useMemo, useState } from 'react'
import { useStoredViewMode } from '@/hooks/useStoredViewMode'
import { useParams } from 'react-router'

import { Skeleton } from '@/components/ui/skeleton'
import {
    TASK_STATUSES,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import { ProjectHeader } from '@/modules/projects/components/project/ProjectHeader'
import { CollaboratorsDialog } from '@/modules/projects/components/shared/CollaboratorsDialog'
import { CreateProjectDialog } from '@/modules/projects/components/shared/CreateProjectDialog'
import { DeleteProjectDialog } from '@/modules/projects/components/shared/DeleteProjectDialog'
import { useProject } from '@/modules/projects/hooks/useProject'
import { useProjectRole } from '@/modules/projects/hooks/useProjectRole'
import {
    CreateTaskDialog,
    DeleteTaskDialog,
    ProjectBoardSkeleton,
    ProjectNotFound,
    TaskBoard,
    TaskBoardToolbar,
    TaskList,
} from '../components'
import { useTasks } from '../hooks'
import type { TaskViewMode } from '../interfaces/task-board.interface'
import type { Task } from '../interfaces/task.interface'
import { filterTasks } from '../utils'

export const ProjectBoardPage = () => {
    const { projectId } = useParams<{ projectId: string }>()
    const {
        data: project,
        isLoading: isProjectLoading,
        isError: isProjectError,
    } = useProject(projectId)
    const {
        data: tasks = [],
        isLoading: isTasksLoading,
        isError: isTasksError,
    } = useTasks(projectId)
    const { isManager } = useProjectRole(project)

    const [isEditOpen, setIsEditOpen] = useState(false)
    const [isCollaboratorsOpen, setIsCollaboratorsOpen] = useState(false)
    const [isDeleteOpen, setIsDeleteOpen] = useState(false)

    const [taskDialogOpen, setTaskDialogOpen] = useState(false)
    const [createTaskStatus, setCreateTaskStatus] = useState<
        TaskStatus | undefined
    >(undefined)
    const [editingTask, setEditingTask] = useState<Task | null>(null)
    const [deletingTask, setDeletingTask] = useState<Task | null>(null)

    const [search, setSearch] = useState('')
    const [selectedStatus, setSelectedStatus] = useState<TaskStatus | 'all'>(
        'all'
    )
    const [viewMode, setViewMode] = useStoredViewMode<TaskViewMode>(
        'uptask:tasks-view-mode',
        ['board', 'list'],
        'board'
    )

    const filteredTasks = useMemo(
        () => filterTasks(tasks, { search, status: selectedStatus }),
        [tasks, search, selectedStatus]
    )

    const hasActiveFilters = search.trim() !== '' || selectedStatus !== 'all'

    const handleClearFilters = () => {
        setSearch('')
        setSelectedStatus('all')
    }

    const handleOpenCreateTask = (status?: TaskStatus) => {
        setEditingTask(null)
        setCreateTaskStatus(status)
        setTaskDialogOpen(true)
    }

    const handleOpenEditTask = (task: Task) => {
        setCreateTaskStatus(undefined)
        setEditingTask(task)
        setTaskDialogOpen(true)
    }

    if (isProjectLoading) {
        return <ProjectBoardSkeleton />
    }

    if (isProjectError || !project) {
        return <ProjectNotFound />
    }

    return (
        <div className="space-y-6">
            <ProjectHeader
                project={project}
                onCollaborators={() => setIsCollaboratorsOpen(true)}
                onEdit={() => setIsEditOpen(true)}
                onDelete={() => setIsDeleteOpen(true)}
            />

            <TaskBoardToolbar
                tasks={tasks}
                search={search}
                onSearchChange={setSearch}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                isManager={isManager}
                onCreateTask={() => handleOpenCreateTask()}
            />

            {isTasksLoading ? (
                viewMode === 'list' ? (
                    <div className="flex flex-col gap-6">
                        {TASK_STATUSES.slice(0, 3).map((status) => (
                            <Skeleton
                                key={status}
                                className="h-36 w-full rounded-2xl"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="overflow-x-auto pb-4">
                        <div className="grid grid-cols-5 gap-5 min-w-340 items-start">
                            {TASK_STATUSES.map((status) => (
                                <Skeleton
                                    key={status}
                                    className="h-72 w-full rounded-[18px]"
                                />
                            ))}
                        </div>
                    </div>
                )
            ) : isTasksError ? (
                <div className="rounded-2xl border border-destructive/30 bg-card p-6 text-center text-sm text-destructive">
                    Ocurrió un error al cargar las tareas del proyecto.
                </div>
            ) : viewMode === 'list' ? (
                <TaskList
                    tasks={filteredTasks}
                    selectedStatus={selectedStatus}
                    isManager={isManager}
                    isFiltered={hasActiveFilters}
                    onClearFilters={handleClearFilters}
                    onCreateTask={handleOpenCreateTask}
                    onEditTask={handleOpenEditTask}
                    onDeleteTask={setDeletingTask}
                />
            ) : (
                <TaskBoard
                    projectId={project.id}
                    tasks={filteredTasks}
                    isManager={isManager}
                    isFiltered={hasActiveFilters}
                    onClearFilters={handleClearFilters}
                    onCreateTask={handleOpenCreateTask}
                    onEditTask={handleOpenEditTask}
                    onDeleteTask={setDeletingTask}
                />
            )}

            <CollaboratorsDialog
                open={isCollaboratorsOpen}
                onOpenChange={setIsCollaboratorsOpen}
                project={project}
            />
            <CreateProjectDialog
                open={isEditOpen}
                onOpenChange={setIsEditOpen}
                project={project}
            />
            <DeleteProjectDialog
                open={isDeleteOpen}
                onOpenChange={setIsDeleteOpen}
                projectId={project.id}
            />

            {isManager && (
                <>
                    <CreateTaskDialog
                        open={taskDialogOpen}
                        onOpenChange={(open) => {
                            setTaskDialogOpen(open)
                            if (!open) {
                                setEditingTask(null)
                                setCreateTaskStatus(undefined)
                            }
                        }}
                        projectId={project.id}
                        initialStatus={createTaskStatus}
                        task={editingTask}
                    />
                    <DeleteTaskDialog
                        open={Boolean(deletingTask)}
                        onOpenChange={(open) => {
                            if (!open) setDeletingTask(null)
                        }}
                        projectId={project.id}
                        task={deletingTask}
                    />
                </>
            )}
        </div>
    )
}
