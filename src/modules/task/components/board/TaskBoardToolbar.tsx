import { Kanban, List, Plus, Search, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
    TASK_STATUSES,
    TASK_STATUS_LABELS,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import { cn } from '@/lib/utils'
import type { TaskViewMode } from '../../interfaces/task-board.interface'
import type { Task } from '../../interfaces/task.interface'
import { TaskProgress } from './TaskProgress'

interface TaskBoardToolbarProps {
    tasks: Task[]
    search: string
    onSearchChange: (value: string) => void
    selectedStatus: TaskStatus | 'all'
    onStatusChange: (status: TaskStatus | 'all') => void
    viewMode: TaskViewMode
    onViewModeChange: (viewMode: TaskViewMode) => void
    isManager: boolean
    onCreateTask: () => void
}

export const TaskBoardToolbar = ({
    tasks,
    search,
    onSearchChange,
    selectedStatus,
    onStatusChange,
    viewMode,
    onViewModeChange,
    isManager,
    onCreateTask,
}: TaskBoardToolbarProps) => {
    return (
        <section
            aria-label="Filtros y progreso del tablero"
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-3.5 rounded-2xl bg-card border border-border/80 shadow-xs"
        >
            <div className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
                <div className="relative w-full sm:w-72">
                    <Search
                        aria-hidden="true"
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-neutral-muted pointer-events-none"
                    />
                    <Input
                        type="text"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Buscar tareas en este proyecto..."
                        aria-label="Buscar tareas en este proyecto"
                        className="h-10 pl-10 pr-8 rounded-xl bg-surface-secondary border-transparent focus-visible:border-primary focus-visible:bg-card text-[13px]"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label="Limpiar búsqueda"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-muted hover:text-foreground transition-colors"
                        >
                            <X className="size-4" />
                        </button>
                    )}
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                    <button
                        type="button"
                        onClick={() => onStatusChange('all')}
                        className={cn(
                            'px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer',
                            selectedStatus === 'all'
                                ? 'bg-charcoal text-white shadow-xs'
                                : 'bg-surface-secondary text-muted-foreground hover:text-foreground hover:bg-surface-dim/50'
                        )}
                    >
                        Todas
                    </button>
                    {TASK_STATUSES.map((status) => (
                        <button
                            key={status}
                            type="button"
                            onClick={() => onStatusChange(status)}
                            className={cn(
                                'px-3.5 py-1.5 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer',
                                selectedStatus === status
                                    ? 'bg-charcoal text-white shadow-xs'
                                    : 'bg-surface-secondary text-muted-foreground hover:text-foreground hover:bg-surface-dim/50'
                            )}
                        >
                            {TASK_STATUS_LABELS[status]}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0">
                <TaskProgress tasks={tasks} />

                <Tabs
                    value={viewMode}
                    onValueChange={(value) =>
                        onViewModeChange(value as TaskViewMode)
                    }
                >
                    <TabsList
                        aria-label="Cambiar vista de tareas"
                        className="h-auto p-1 rounded-xl bg-surface-secondary border border-border/70"
                    >
                        <TabsTrigger
                            value="board"
                            aria-label="Vista Kanban"
                            title="Vista Kanban"
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground data-active:bg-card data-active:text-primary data-active:shadow-xs cursor-pointer"
                        >
                            <Kanban className="size-4.5" />
                        </TabsTrigger>
                        <TabsTrigger
                            value="list"
                            aria-label="Vista Lista"
                            title="Vista Lista"
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground data-active:bg-card data-active:text-primary data-active:shadow-xs cursor-pointer"
                        >
                            <List className="size-4.5" />
                        </TabsTrigger>
                    </TabsList>
                </Tabs>

                {isManager && (
                    <Button
                        type="button"
                        onClick={onCreateTask}
                        className="h-10 px-4 rounded-full bg-primary hover:bg-primary-container text-primary-foreground text-[13px] font-semibold shadow-sm gap-1.5"
                    >
                        <Plus className="size-4" />
                        <span>Nueva tarea</span>
                    </Button>
                )}
            </div>
        </section>
    )
}
