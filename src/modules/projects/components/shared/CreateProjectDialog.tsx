import { zodResolver } from '@hookform/resolvers/zod'
import {
    AlertCircle,
    Building2,
    Calendar as CalendarIcon,
    Folder,
    FolderPlus,
    Loader2,
    Pencil,
    Plus,
    Save,
    X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { es } from 'react-day-picker/locale'
import { Controller, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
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
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { getErrorMessage } from '@/shared/utils/get-error-message'

import { useCreateProject } from '../../hooks/useCreateProject'
import { useUpdateProject } from '../../hooks/useUpdateProject'
import type { Project } from '../../interfaces/project.interface'
import {
    type CreateProjectFormData,
    CreateProjectSchema,
} from '../../schemas/create-project.schema'
import { formatShortDate } from '../../utils/format-short-date'

const parseDeadline = (deadline?: Date | string): Date | undefined => {
    if (!deadline) return undefined
    const parsed = new Date(deadline)
    return Number.isNaN(parsed.getTime()) ? undefined : parsed
}

interface CreateProjectDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    project?: Project
}

export const CreateProjectDialog = ({
    open,
    onOpenChange,
    project,
}: CreateProjectDialogProps) => {
    const isEditing = Boolean(project)
    const [datePickerOpen, setDatePickerOpen] = useState(false)

    const {
        mutate: createProject,
        isPending: isCreating,
        error: createError,
        reset: resetCreate,
    } = useCreateProject()

    const {
        mutate: updateProject,
        isPending: isUpdating,
        error: updateError,
        reset: resetUpdate,
    } = useUpdateProject()

    const isPending = isCreating || isUpdating
    const error = createError ?? updateError

    const formValues = useMemo<CreateProjectFormData>(
        () => ({
            name: project?.name ?? '',
            client: project?.client ?? '',
            description: project?.description ?? '',
            deadline: parseDeadline(project?.deadline),
        }),
        [
            project?.name,
            project?.client,
            project?.description,
            project?.deadline,
        ]
    )

    const {
        control,
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CreateProjectFormData>({
        resolver: zodResolver(CreateProjectSchema),
        values: formValues,
    })

    const handleClose = (nextOpen: boolean) => {
        if (!nextOpen) {
            reset()
            resetCreate()
            resetUpdate()
        }
        onOpenChange(nextOpen)
    }

    const onSubmit = handleSubmit((data) => {
        if (isEditing && project) {
            updateProject(
                { projectId: project.id, formData: data },
                {
                    onSuccess: () => {
                        reset()
                        onOpenChange(false)
                    },
                }
            )
            return
        }

        createProject(data, {
            onSuccess: () => {
                reset()
                onOpenChange(false)
            },
        })
    })

    const HeaderIcon = isEditing ? Pencil : FolderPlus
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
                            {isEditing
                                ? 'Editar proyecto'
                                : 'Crear nuevo proyecto'}
                        </DialogTitle>
                        <DialogDescription className="text-[14px] text-muted-foreground">
                            {isEditing
                                ? 'Actualiza la información principal de tu espacio de trabajo.'
                                : 'Completa los detalles para organizar tu próximo espacio de trabajo.'}
                        </DialogDescription>
                    </div>
                </DialogHeader>

                <form
                    id="project-form"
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
                            htmlFor="project-name"
                            className="text-[13px] font-semibold text-foreground"
                        >
                            Nombre del proyecto{' '}
                            <span className="text-primary">*</span>
                        </Label>
                        <div className="relative">
                            <Folder className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4.5 text-muted-foreground" />
                            <Input
                                id="project-name"
                                type="text"
                                placeholder="Ej. Rediseño Web Corporativa"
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
                            htmlFor="project-client"
                            className="text-[13px] font-semibold text-foreground"
                        >
                            Cliente <span className="text-primary">*</span>
                        </Label>
                        <div className="relative">
                            <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4.5 text-muted-foreground" />
                            <Input
                                id="project-client"
                                type="text"
                                placeholder="Ej. Estudio Creativo Norte"
                                aria-invalid={!!errors.client}
                                className="h-11 pl-10 pr-3.5 rounded-xl bg-surface-secondary/70 border-border/80 focus-visible:bg-card focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"
                                {...register('client')}
                            />
                        </div>
                        {errors.client && (
                            <p className="text-xs font-medium text-destructive">
                                {errors.client.message}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label
                            htmlFor="project-deadline"
                            className="text-[13px] font-semibold text-foreground"
                        >
                            Fecha límite{' '}
                            <span className="text-xs font-normal text-muted-foreground">
                                (opcional)
                            </span>
                        </Label>
                        <Controller
                            control={control}
                            name="deadline"
                            render={({ field }) => {
                                const formattedDate = field.value
                                    ? formatShortDate(field.value, {
                                          includeYear: true,
                                      })
                                    : ''

                                return (
                                    <div className="flex items-center gap-2">
                                        <Popover
                                            open={datePickerOpen}
                                            onOpenChange={setDatePickerOpen}
                                        >
                                            <PopoverTrigger
                                                render={
                                                    <Button
                                                        id="project-deadline"
                                                        type="button"
                                                        variant="outline"
                                                        className={cn(
                                                            'h-11 w-full justify-start gap-2.5 px-3.5 rounded-xl bg-surface-secondary/70 border-border/80 font-normal hover:bg-surface-secondary focus-visible:bg-card focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15',
                                                            !formattedDate &&
                                                                'text-muted-foreground'
                                                        )}
                                                    />
                                                }
                                            >
                                                <CalendarIcon className="size-4.5 text-muted-foreground shrink-0" />
                                                <span className="truncate">
                                                    {formattedDate ||
                                                        'Seleccionar fecha límite'}
                                                </span>
                                            </PopoverTrigger>
                                            <PopoverContent
                                                className="w-auto p-0 rounded-2xl border-border/80 shadow-popover"
                                                align="start"
                                            >
                                                <Calendar
                                                    mode="single"
                                                    locale={es}
                                                    selected={
                                                        field.value ?? undefined
                                                    }
                                                    onSelect={(date) => {
                                                        field.onChange(
                                                            date ??
                                                                (isEditing
                                                                    ? null
                                                                    : undefined)
                                                        )
                                                        setDatePickerOpen(false)
                                                    }}
                                                />
                                            </PopoverContent>
                                        </Popover>
                                        {field.value && (
                                            <Button
                                                type="button"
                                                variant="outline"
                                                size="icon"
                                                aria-label="Limpiar fecha límite"
                                                onClick={() =>
                                                    field.onChange(
                                                        isEditing
                                                            ? null
                                                            : undefined
                                                    )
                                                }
                                                className="h-11 w-11 shrink-0 rounded-xl bg-surface-secondary/70 border-border/80 text-muted-foreground hover:text-foreground"
                                            >
                                                <X className="size-4" />
                                            </Button>
                                        )}
                                    </div>
                                )
                            }}
                        />
                        {errors.deadline && (
                            <p className="text-xs font-medium text-destructive">
                                {errors.deadline.message}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <Label
                            htmlFor="project-description"
                            className="text-[13px] font-semibold text-foreground"
                        >
                            Descripción
                        </Label>
                        <Textarea
                            id="project-description"
                            rows={3}
                            placeholder="Describe brevemente los objetivos, alcance o notas clave del proyecto..."
                            className="p-3.5 rounded-xl bg-surface-secondary/70 border-border/80 focus-visible:bg-card focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15 resize-none"
                            {...register('description')}
                        />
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
                        form="project-form"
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
                                  : 'Crear proyecto'}
                        </span>
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
