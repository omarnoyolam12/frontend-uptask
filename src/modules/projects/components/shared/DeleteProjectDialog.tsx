import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Trash2 } from 'lucide-react'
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
import { getErrorMessage } from '@/shared/utils/get-error-message'

import { useDeleteProject } from '../../hooks/useDeleteProject'
import {
    type DeleteProjectFormData,
    DeleteProjectSchema,
} from '../../schemas/delete-project.schema'

interface DeleteProjectDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    projectId?: string
}

export const DeleteProjectDialog = ({
    open,
    onOpenChange,
    projectId,
}: DeleteProjectDialogProps) => {
    const [showPassword, setShowPassword] = useState(false)
    const {
        mutate: deleteProject,
        isPending,
        error,
        reset: resetMutation,
    } = useDeleteProject()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<DeleteProjectFormData>({
        resolver: zodResolver(DeleteProjectSchema),
        defaultValues: {
            password: '',
        },
    })

    const handleClose = (nextOpen: boolean) => {
        if (!nextOpen) {
            reset()
            resetMutation()
            setShowPassword(false)
        }
        onOpenChange(nextOpen)
    }

    const onSubmit = handleSubmit((data) => {
        if (!projectId) return

        deleteProject(
            { projectId, formData: data },
            {
                onSuccess: () => {
                    reset()
                    setShowPassword(false)
                    onOpenChange(false)
                },
            }
        )
    })

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-115 rounded-3xl p-7 gap-6 border-border/80 shadow-popover">
                <DialogHeader className="items-start gap-4 text-left pr-6">
                    <div className="w-12 h-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
                        <Trash2 className="size-6" />
                    </div>
                    <div className="space-y-1.5">
                        <DialogTitle className="text-[20px] font-bold text-foreground">
                            Eliminar proyecto
                        </DialogTitle>
                        <DialogDescription className="text-[14px] text-muted-foreground leading-relaxed">
                            Esta acción es permanente y eliminará todas las
                            tareas, notas y colaboradores asociados.
                        </DialogDescription>
                    </div>
                </DialogHeader>

                <form
                    id="delete-project-form"
                    onSubmit={onSubmit}
                    noValidate
                    className="space-y-4"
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
                            htmlFor="manager-password"
                            className="text-[13px] font-semibold text-foreground"
                        >
                            Contraseña del manager{' '}
                            <span className="text-destructive">*</span>
                        </Label>
                        <div className="relative">
                            <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4.5 text-muted-foreground" />
                            <Input
                                id="manager-password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Ingresa tu contraseña actual"
                                autoComplete="current-password"
                                aria-invalid={!!errors.password}
                                className="h-11 pl-10 pr-11 rounded-xl bg-card border-border focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"
                                {...register('password')}
                            />
                            <button
                                type="button"
                                aria-label={
                                    showPassword
                                        ? 'Ocultar contraseña'
                                        : 'Mostrar contraseña'
                                }
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-surface-secondary transition-colors"
                            >
                                {showPassword ? (
                                    <EyeOff className="size-4.5" />
                                ) : (
                                    <Eye className="size-4.5" />
                                )}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-xs font-medium text-destructive">
                                {errors.password.message}
                            </p>
                        )}
                    </div>
                </form>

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
                        type="submit"
                        form="delete-project-form"
                        variant="destructive"
                        disabled={isPending}
                        className="h-10 px-5 rounded-full font-semibold gap-1.5 shadow-sm"
                    >
                        {isPending && (
                            <Loader2 className="size-4 animate-spin" />
                        )}
                        <span>
                            {isPending ? 'Eliminando...' : 'Eliminar proyecto'}
                        </span>
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
