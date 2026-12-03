import { zodResolver } from '@hookform/resolvers/zod'
import {
    AlertCircle,
    Building2,
    Folder,
    FolderPlus,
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
import { getErrorMessage } from '@/shared/utils/get-error-message'

import { useCreateProject } from '../../hooks/useCreateProject'
import { useUpdateProject } from '../../hooks/useUpdateProject'
import type { Project } from '../../interfaces/project.interface'
import {
    type CreateProjectFormData,
    CreateProjectSchema,
} from '../../schemas/create-project.schema'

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

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<CreateProjectFormData>({
        resolver: zodResolver(CreateProjectSchema),
        values: {
            name: project?.name ?? '',
            client: project?.client ?? '',
            description: project?.description ?? '',
        },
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
