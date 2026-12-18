import { ClipboardList, Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
    Empty,
    EmptyContent,
    EmptyDescription,
    EmptyHeader,
    EmptyMedia,
    EmptyTitle,
} from '@/components/ui/empty'
import type { TaskStatus } from '@/interfaces/task-status.interface'

interface TaskBoardEmptyProps {
    isFiltered?: boolean
    isManager?: boolean
    onClearFilters?: () => void
    onCreateTask?: (status?: TaskStatus) => void
}

export const TaskBoardEmpty = ({
    isFiltered = false,
    isManager = false,
    onClearFilters,
    onCreateTask,
}: TaskBoardEmptyProps) => {
    return (
        <Empty className="border border-border bg-card rounded-2xl">
            <EmptyHeader>
                <EmptyMedia variant="icon">
                    <ClipboardList />
                </EmptyMedia>
                <EmptyTitle>
                    {isFiltered
                        ? 'No hay tareas que coincidan'
                        : 'Aún no hay tareas en este proyecto'}
                </EmptyTitle>
                <EmptyDescription>
                    {isFiltered
                        ? 'Prueba ajustando el texto de búsqueda o limpiando los filtros activos.'
                        : 'Cuando se agreguen tareas al proyecto aparecerán organizadas por estado en este tablero.'}
                </EmptyDescription>
            </EmptyHeader>
            {isFiltered && onClearFilters ? (
                <EmptyContent>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClearFilters}
                        className="rounded-full"
                    >
                        Limpiar filtros
                    </Button>
                </EmptyContent>
            ) : (
                !isFiltered &&
                isManager &&
                onCreateTask && (
                    <EmptyContent>
                        <Button
                            type="button"
                            onClick={() => onCreateTask('pending')}
                            className="h-10 px-5 rounded-full bg-primary hover:bg-primary-container text-primary-foreground font-semibold gap-1.5"
                        >
                            <Plus className="size-4" />
                            <span>Nueva tarea</span>
                        </Button>
                    </EmptyContent>
                )
            )}
        </Empty>
    )
}
