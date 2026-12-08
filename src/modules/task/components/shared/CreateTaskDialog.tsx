import { useMemo } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    AlertCircle,
    ClipboardPlus,
    ListTodo,
    Loader2,
    Pencil,
    Plus,
    Save,
} from 'lucide-react'
import { useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
    TASK_STATUS_LABELS,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { useCreateTask } from '../../hooks/useCreateTask'
import { useUpdateTask } from '../../hooks/useUpdateTask'
import { useUpdateTaskStatus } from '../../hooks/useUpdateTaskStatus'
import type { Task } from '../../interfaces/task.interface'
import {
    type CreateTaskFormData,
    CreateTaskSchema,
} from '../../schemas/create-task.schema'
import {
    type UpdateTaskFormData,
    UpdateTaskSchema,
} from '../../schemas/update-task.schema'

interface CreateTaskDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    projectId: string
    initialStatus?: TaskStatus
    task?: Task | null
}

type TaskFormValues = CreateTaskFormData | UpdateTaskFormData

export const CreateTaskDialog = ({
    open,
    onOpenChange,
    projectId,
    initialStatus,
    task,
}: CreateTaskDialogProps) => {
    const isEditing = Boolean(task)

    const {
        mutate: createTask,
        isPending: isCreating,
        error: createError,
        reset: resetCreate,
    } = useCreateTask()

    const {
        mutate: updateTask,
        isPending: isUpdating,
        error: updateError,
        reset: resetUpdate,
    } = useUpdateTask()

    const {
        mutateAsync: updateTaskStatus,
        isPending: isUpdatingStatus,
        error: updateStatusError,
        reset: resetUpdateStatus,
    } = useUpdateTaskStatus()

    const isPending = isCreating || isUpdating || isUpdatingStatus
    const error = createError ?? updateError ?? updateStatusError

    const formValues = useMemo<TaskFormValues>(
        () => ({
            name: task?.name ?? '',
            description: task?.description ?? '',
        }),
        [task?.name, task?.description]
    )

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<TaskFormValues>({
        resolver: zodResolver(isEditing ? UpdateTaskSchema : CreateTaskSchema),
        values: formValues,
    })

    const handleClose = (nextOpen: boolean) => {
        if (!nextOpen) {
            reset()
            resetCreate()
            resetUpdate()
            resetUpdateStatus()
        }
        onOpenChange(nextOpen)
    }

    const onSubmit = handleSubmit((data) => {
        if (isEditing && task) {
            updateTask(
                {
                    projectId,
                    taskId: task.id,
                    formData: data as UpdateTaskFormData,
                },
                {
                    onSuccess: () => {
                        reset()
                        onOpenChange(false)
                    },
                }
            )
            return
        }

        createTask(
            { projectId, formData: data as CreateTaskFormData },
            {
                onSuccess: async (response) => {
                    const createdTask = response.data
                    if (
                        initialStatus &&
                        createdTask?.id &&
                        createdTask.status !== initialStatus
                    ) {
                        await updateTaskStatus({
                            projectId,
                            taskId: createdTask.id,
                            status: initialStatus,
                        })
                    }
                    reset()
                    onOpenChange(false)
                },
            }
        )
    })

    const HeaderIcon = isEditing ? Pencil : ClipboardPlus
    const SubmitIcon = isEditing ? Save : Plus

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-135 rounded-3xl p-7 gap-6 border-border/80 shadow-popover">
                <DialogHeader className="flex-row items-start gap-4 text-left">
                    <div className="w-12 h-12 rounded-2xl bg-primary-fixed/50 text-primary flex items-center justify-center shrink-0">
                        <HeaderIcon className="size-6" />
                    </div>
                    <div className="space-y-1 pr-6">
                        <DialogTitle className="text-[20px] font-bold text-foreground">
                            {isEditing ? 'Editar tarea' : 'Crear nueva tarea'}
                        </DialogTitle>
                        <DialogDescription className="text-[14px] text-muted-foreground">
                            {isEditing
                                ? 'Actualiza el nombre o la descripción de la tarea.'
                                : initialStatus
                                  ? `Se agregará a la columna "${TASK_STATUS_LABELS[initialStatus]}".`
                                  : 'Completa los detalles para agregar una tarea al tablero.'}
                        </DialogDescription>
                    </div>
                </DialogHeader>

                <form
                    id="task-form"
                    onSubmit={onSubmit}
                    noValidate
                    className="flex flex-col gap-4"
                >
                    {error && (
                        <div
                            role="alert"
                            className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                        >
                            <AlertCircle className="size-4 shrink-0" />
                            <span>{getErrorMessage(error)}</span>
                        </div>
                    )}

                    <div className="flex flex-col gap-1.5">
                        <Label
                            htmlFor="task-name"
                            className="text-[13px] font-semibold text-foreground"
                        >
                            Nombre de la tarea{' '}
                            <span className="text-primary">*</span>
                        </Label>
                        <div className="relative">
                            <ListTodo className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4.5 text-muted-foreground" />
                            <Input
                                id="task-name"
                                type="text"
                                placeholder="Ej. Definir especificaciones de API v2"
                                aria-invalid={!!errors.name}
                                className="h-11 pl-10 pr-3.5 rounded-xl bg-surface-secondary/70 border-border/80 focus-visible:bg-card focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"
                                {...register('name')}
                            />
                        </div>
                        {errors.name && (
                            <p className="text-xs font-medium text-destructive">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label
                            htmlFor="task-description"
                            className="text-[13px] font-semibold text-foreground"
                        >
                            Descripción{' '}
                            {!isEditing && (
                                <span className="text-xs font-normal text-muted-foreground">
                                    (opcional)
                                </span>
                            )}
                        </Label>
                        <Textarea
                            id="task-description"
                            rows={3}
                            placeholder="Describe los detalles, criterios o contexto de esta tarea..."
                            className="p-3.5 rounded-xl bg-surface-secondary/70 border-border/80 focus-visible:bg-card focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15 resize-none"
                            {...register('description')}
                        />
                        {errors.description && (
                            <p className="text-xs font-medium text-destructive">
                                {errors.description.message}
                            </p>
                        )}
                    </div>
                </form>

                <DialogFooter className="pt-4 border-t border-border/60 gap-2">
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
                        type="submit"
                        form="task-form"
                        disabled={isPending}
                        className="h-10 px-6 rounded-full bg-primary hover:bg-primary-container text-primary-foreground font-semibold gap-1.5 shadow-sm"
                    >
                        {isPending ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <SubmitIcon className="size-4" />
                        )}
                        <span>
                            {isPending
                                ? isEditing
                                    ? 'Guardando...'
                                    : 'Creando...'
                                : isEditing
                                  ? 'Guardar cambios'
                                  : 'Crear tarea'}
                        </span>
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
