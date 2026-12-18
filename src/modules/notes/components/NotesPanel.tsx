import { AlertCircle, RefreshCw, StickyNote } from 'lucide-react'

import { ApiError } from '@/api/api-error'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { useNotes } from '../hooks/useNotes'
import { NoteComposer } from './NoteComposer'
import { NoteItem } from './NoteItem'

interface NotesPanelProps {
    projectId: string
    taskId: string
}

export const NotesPanel = ({ projectId, taskId }: NotesPanelProps) => {
    const {
        data: notes = [],
        isLoading,
        isError,
        error,
        refetch,
    } = useNotes(projectId, taskId)

    const chronologicalNotes = [...notes].sort(
        (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    )

    const isNotFound = error instanceof ApiError && error.status === 404

    return (
        <section
            aria-label="Notas del equipo"
            className="bg-card rounded-2xl border border-border/80 shadow-card flex flex-col overflow-hidden"
        >
            {/* Header */}
            <header className="p-5 sm:p-6 pb-4 flex items-center justify-between border-b border-border/60">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-tint-rose border border-primary/20 flex items-center justify-center text-primary shrink-0">
                        <StickyNote className="size-4.5" />
                    </div>
                    <h2 className="text-[16px] font-bold text-foreground">
                        Notas del equipo
                    </h2>
                </div>

                {!isLoading && !isError && (
                    <span className="text-[12px] font-medium text-muted-foreground">
                        {chronologicalNotes.length}{' '}
                        {chronologicalNotes.length === 1 ? 'nota' : 'notas'}
                    </span>
                )}
            </header>

            {/* Thread List */}
            <div className="p-5 sm:p-6 flex flex-col gap-3.5 max-h-140 overflow-y-auto">
                {isLoading ? (
                    <div className="flex flex-col gap-3.5">
                        <Skeleton className="h-24 w-full rounded-xl" />
                        <Skeleton className="h-24 w-full rounded-xl" />
                        <Skeleton className="h-20 w-full rounded-xl" />
                    </div>
                ) : isError ? (
                    <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 flex flex-col items-center text-center gap-2.5">
                        <AlertCircle className="size-5 text-destructive" />
                        <div className="flex flex-col gap-1">
                            <p className="text-[13px] font-semibold text-foreground">
                                {isNotFound
                                    ? 'No se pudieron cargar las notas'
                                    : 'Error al cargar las notas'}
                            </p>
                            <p className="text-[12px] text-muted-foreground">
                                {getErrorMessage(error)}
                            </p>
                        </div>
                        {!isNotFound && (
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => refetch()}
                                className="h-8 text-[12px] gap-1.5 mt-1"
                            >
                                <RefreshCw className="size-3.5" />
                                <span>Reintentar</span>
                            </Button>
                        )}
                    </div>
                ) : chronologicalNotes.length === 0 ? (
                    <div className="py-8 text-center flex flex-col items-center gap-2">
                        <p className="text-[13px] font-medium text-muted-foreground">
                            Aún no hay notas en esta tarea.
                        </p>
                        <p className="text-[12px] text-muted-foreground/80">
                            Escribe la primera nota para colaborar con tu
                            equipo.
                        </p>
                    </div>
                ) : (
                    chronologicalNotes.map((note) => (
                        <NoteItem
                            key={note.id}
                            note={note}
                            projectId={projectId}
                            taskId={taskId}
                        />
                    ))
                )}
            </div>

            {/* Composer */}
            {!isNotFound && (
                <div className="p-5 sm:p-6 pt-3 border-t border-border/60 bg-card">
                    <NoteComposer projectId={projectId} taskId={taskId} />
                </div>
            )}
        </section>
    )
}
