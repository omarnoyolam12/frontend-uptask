import { useMemo } from 'react'
import { DragDropProvider, DragOverlay } from '@dnd-kit/react'

import {
    TASK_STATUSES,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import { groupTasksByStatus, isTaskStatus } from '../../utils'
import { useUpdateTaskStatus } from '../../hooks/useUpdateTaskStatus'
import type { Task } from '../../interfaces/task.interface'
import { TaskBoardEmpty } from './TaskBoardEmpty'
import { TaskCard } from './TaskCard'
import { TaskColumn } from './TaskColumn'

interface TaskBoardProps {
    projectId: string
    tasks: Task[]
    isManager?: boolean
    isFiltered?: boolean
    onClearFilters?: () => void
    onCreateTask?: (status?: TaskStatus) => void
    onEditTask?: (task: Task) => void
    onDeleteTask?: (task: Task) => void
}

export const TaskBoard = ({
    projectId,
    tasks,
    isManager = false,
    isFiltered = false,
    onClearFilters,
    onCreateTask,
    onEditTask,
    onDeleteTask,
}: TaskBoardProps) => {
    const { mutate: updateTaskStatus } = useUpdateTaskStatus()

    const groupedTasks = useMemo(() => groupTasksByStatus(tasks), [tasks])

    if (tasks.length === 0) {
        return (
            <TaskBoardEmpty
                isFiltered={isFiltered}
                isManager={isManager}
                onClearFilters={onClearFilters}
                onCreateTask={onCreateTask}
            />
        )
    }

    return (
        <DragDropProvider
            onDragEnd={(event) => {
                if (event.canceled) return

                const source = event.operation.source
                const target = event.operation.target
                if (!source || !target) return

                const task = source.data?.task as Task | undefined
                const nextStatus = target.data?.status ?? target.id

                if (!task || !isTaskStatus(nextStatus)) return
                if (task.status === nextStatus) return

                updateTaskStatus({
                    projectId,
                    taskId: task.id,
                    status: nextStatus,
                })
            }}
        >
            <div className="overflow-x-auto px-1 pt-1 pb-4">
                <div className="grid grid-cols-5 gap-5 min-w-340 items-start">
                    {TASK_STATUSES.map((status) => (
                        <TaskColumn
                            key={status}
                            status={status}
                            tasks={groupedTasks[status]}
                            isManager={isManager}
                            onCreateTask={onCreateTask}
                            onEditTask={onEditTask}
                            onDeleteTask={onDeleteTask}
                        />
                    ))}
                </div>
            </div>

            <DragOverlay>
                {(source) => {
                    const task = source?.data?.task as Task | undefined
                    return task ? <TaskCard task={task} isOverlay /> : null
                }}
            </DragOverlay>
        </DragDropProvider>
    )
}
