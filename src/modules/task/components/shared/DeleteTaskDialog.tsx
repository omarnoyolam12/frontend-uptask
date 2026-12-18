import { AlertCircle, AlertTriangle, Loader2, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { useDeleteTask } from '../../hooks/useDeleteTask'
import type { Task } from '../../interfaces/task.interface'

interface DeleteTaskDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    projectId: string
    task: Task | null
}

export const DeleteTaskDialog = ({
    open,
    onOpenChange,
    projectId,
    task,
}: DeleteTaskDialogProps) => {
    const {
        mutate: deleteTask,
        isPending,
        error,
        reset: resetMutation,
    } = useDeleteTask()

    const handleClose = (nextOpen: boolean) => {
        if (!nextOpen) {
            resetMutation()
        }
        onOpenChange(nextOpen)
    }

    const handleConfirmDelete = () => {
        if (!task) return

        deleteTask(
            { projectId, taskId: task.id },
            {
                onSuccess: () => {
                    onOpenChange(false)
                },
            }
        )
    }

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-115 rounded-3xl p-7 gap-6 border-border/80 shadow-popover">
                <DialogHeader className="items-start gap-4 text-left pr-6">
                    <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
                        <Trash2 className="size-6" />
                    </div>
                    <div className="space-y-1.5">
                        <DialogTitle className="text-[20px] font-bold text-foreground">
                            Eliminar tarea
                        </DialogTitle>
                        <DialogDescription className="text-[14px] text-muted-foreground leading-relaxed">
                            {task ? (
                                <>
                                    Estás por eliminar{' '}
                                    <strong className="text-foreground font-semibold">
                                        {task.name}
                                    </strong>
                                    . Esta acción no se puede deshacer.
                                </>
                            ) : (
                                'Esta acción no se puede deshacer.'
                            )}
                        </DialogDescription>
                    </div>
                </DialogHeader>

                <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-destructive/20 bg-destructive/10 px-3.5 py-3 text-xs font-medium text-destructive"
                >
                    <AlertTriangle className="size-4 shrink-0 mt-0.5" />
                    <span>
                        Al eliminar esta tarea también se borrarán de forma
                        permanente todas sus notas asociadas.
                    </span>
                </div>

                {error && (
                    <div
                        role="alert"
                        className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                    >
                        <AlertCircle className="size-4 shrink-0" />
                        <span>{getErrorMessage(error)}</span>
                    </div>
                )}

                <DialogFooter className="pt-2 gap-2">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={isPending}
                        onClick={() => handleClose(false)}
                        className="h-10 px-5 rounded-full font-semibold"
                    >
                        Cancelar
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        disabled={isPending || !task}
                        onClick={handleConfirmDelete}
                        className="h-10 px-5 rounded-full font-semibold gap-1.5 shadow-sm"
                    >
                        {isPending ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <Trash2 className="size-4" />
                        )}
                        <span>
                            {isPending ? 'Eliminando...' : 'Eliminar tarea'}
                        </span>
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
