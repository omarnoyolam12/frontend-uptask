import { useState } from 'react'
import {
    AlertCircle,
    Check,
    Loader2,
    Plus,
    Search,
    Users,
    X,
} from 'lucide-react'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { useSearchUser } from '@/modules/user/hooks/useSearchUser'
import { getErrorMessage } from '@/shared/utils/get-error-message'

import { useAddCollaborator } from '../../hooks/useAddCollaborator'
import { useCollaborators } from '../../hooks/useCollaborators'
import { useProjectRole } from '../../hooks/useProjectRole'
import { useRemoveCollaborator } from '../../hooks/useRemoveCollaborator'
import type { Project } from '../../interfaces/project.interface'
import { getInitials } from '../../utils/navigation.config'

interface CollaboratorsDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    project: Project
}

export const CollaboratorsDialog = ({
    open,
    onOpenChange,
    project,
}: CollaboratorsDialogProps) => {
    const [confirmingUserId, setConfirmingUserId] = useState<string | null>(
        null
    )
    const { isManager } = useProjectRole(project)

    const {
        data: collaborators = [],
        isLoading: isLoadingCollaborators,
        isError: isCollaboratorsError,
    } = useCollaborators(open ? project.id : undefined)

    const {
        register,
        errors,
        onSubmit: onSearchSubmit,
        resetSearch,
        searchQuery,
        user: foundUser,
        isSearching,
        isNotFound,
        searchErrorMessage,
    } = useSearchUser()

    const {
        mutate: addCollaborator,
        isPending: isAdding,
        error: addError,
        reset: resetAdd,
    } = useAddCollaborator()

    const {
        mutate: removeCollaborator,
        isPending: isRemoving,
        variables: removingVars,
        error: removeError,
        reset: resetRemove,
    } = useRemoveCollaborator()

    const handleClose = (nextOpen: boolean) => {
        if (!nextOpen) {
            setConfirmingUserId(null)
            resetSearch()
            resetAdd()
            resetRemove()
        }
        onOpenChange(nextOpen)
    }

    const mutationError = addError ?? removeError
    const projectCollaborators = collaborators.filter(
        (member) => member.id !== project.managerId
    )

    const isAlreadyMember = (userId: string) =>
        project.managerId === userId ||
        projectCollaborators.some((member) => member.id === userId)

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent className="sm:max-w-140 rounded-3xl p-7 gap-6 border-border/80 shadow-popover">
                <DialogHeader className="flex-row items-start gap-4 text-left pr-6">
                    <div className="w-12 h-12 rounded-2xl bg-primary-fixed/50 text-primary flex items-center justify-center shrink-0">
                        <Users className="size-6" />
                    </div>
                    <div className="space-y-1">
                        <DialogTitle className="text-[20px] font-bold text-foreground">
                            Colaboradores del proyecto
                        </DialogTitle>
                        <DialogDescription className="text-[14px] text-muted-foreground">
                            Gestiona quién tiene acceso a este espacio de
                            trabajo.
                        </DialogDescription>
                    </div>
                </DialogHeader>

                {mutationError && (
                    <div
                        role="alert"
                        className="flex items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-3.5 py-2.5 text-xs font-medium text-destructive"
                    >
                        <AlertCircle className="size-4 shrink-0" />
                        <span>{getErrorMessage(mutationError)}</span>
                    </div>
                )}

                {isManager && (
                    <>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <Label
                                    htmlFor="search-collaborator"
                                    className="text-[13px] font-semibold text-foreground"
                                >
                                    Agregar colaborador
                                </Label>
                                <Badge
                                    variant="secondary"
                                    className="h-auto px-2.5 py-0.5 bg-surface-secondary text-muted-foreground text-[11px] font-semibold border border-border/60"
                                >
                                    Solo manager
                                </Badge>
                            </div>

                            <form
                                onSubmit={(event) => {
                                    resetAdd()
                                    onSearchSubmit(event)
                                }}
                                noValidate
                                className="flex items-center gap-2.5"
                            >
                                <div className="relative flex-1">
                                    <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 size-4.5 text-muted-foreground" />
                                    <Input
                                        id="search-collaborator"
                                        type="text"
                                        placeholder="Buscar por email o username exacto..."
                                        aria-invalid={!!errors.q}
                                        className="h-11 pl-10 pr-3.5 rounded-xl bg-card border-border focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/15"
                                        {...register('q')}
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={isSearching}
                                    className="h-11 px-5 rounded-full bg-primary hover:bg-primary-container text-primary-foreground font-semibold shrink-0"
                                >
                                    {isSearching ? (
                                        <Loader2 className="size-4 animate-spin" />
                                    ) : (
                                        'Buscar'
                                    )}
                                </Button>
                            </form>

                            {errors.q && (
                                <p className="text-xs font-medium text-destructive">
                                    {errors.q.message}
                                </p>
                            )}

                            {searchQuery && !isSearching && isNotFound && (
                                <p className="text-xs text-muted-foreground px-1">
                                    No se encontró ningún usuario.
                                </p>
                            )}

                            {searchQuery &&
                                !isSearching &&
                                searchErrorMessage && (
                                    <p className="text-xs font-medium text-destructive px-1">
                                        {searchErrorMessage}
                                    </p>
                                )}

                            {!isSearching &&
                                !foundUser &&
                                searchQuery &&
                                !isNotFound &&
                                !searchErrorMessage && (
                                    <p className="text-xs text-muted-foreground px-1">
                                        No se encontró ningún usuario.
                                    </p>
                                )}

                            {!isSearching && foundUser && (
                                <div className="flex items-center justify-between p-3 rounded-2xl bg-card border border-border/80 shadow-xs">
                                    <div className="flex items-center gap-3 min-w-0">
                                        <Avatar className="size-10 border border-border/60 shrink-0">
                                            <AvatarImage
                                                src={foundUser.avatarUrl}
                                                alt={foundUser.name}
                                            />
                                            <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                                                {getInitials(foundUser.name)}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold text-foreground truncate">
                                                {foundUser.name}
                                            </p>
                                            <p className="text-xs text-muted-foreground truncate">
                                                @{foundUser.username}
                                            </p>
                                        </div>
                                    </div>

                                    {isAlreadyMember(foundUser.id) ? (
                                        <Badge
                                            variant="secondary"
                                            className="ml-3 h-auto px-3 py-1 bg-surface-secondary text-muted-foreground text-xs font-semibold shrink-0"
                                        >
                                            Ya es miembro
                                        </Badge>
                                    ) : (
                                        <Button
                                            type="button"
                                            size="sm"
                                            disabled={isAdding}
                                            onClick={() =>
                                                addCollaborator(
                                                    {
                                                        projectId: project.id,
                                                        userId: foundUser.id,
                                                    },
                                                    {
                                                        onSuccess: () =>
                                                            resetSearch(),
                                                    }
                                                )
                                            }
                                            className="ml-3 rounded-full bg-primary hover:bg-primary-container text-primary-foreground font-semibold gap-1 shrink-0"
                                        >
                                            {isAdding ? (
                                                <Loader2 className="size-3.5 animate-spin" />
                                            ) : (
                                                <Plus className="size-3.5" />
                                            )}
                                            <span>Agregar</span>
                                        </Button>
                                    )}
                                </div>
                            )}
                        </div>

                        <Separator />
                    </>
                )}

                <div className="space-y-3">
                    <h3 className="text-[13px] font-semibold text-foreground">
                        Colaboradores del proyecto (
                        {projectCollaborators.length})
                    </h3>

                    {isLoadingCollaborators && (
                        <div className="space-y-2">
                            {Array.from({ length: 2 }).map((_, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between p-2.5"
                                >
                                    <div className="flex items-center gap-3">
                                        <Skeleton className="size-10 rounded-full" />
                                        <div className="space-y-1.5">
                                            <Skeleton className="h-4 w-32" />
                                            <Skeleton className="h-3 w-24" />
                                        </div>
                                    </div>
                                    <Skeleton className="h-6 w-20 rounded-full" />
                                </div>
                            ))}
                        </div>
                    )}

                    {isCollaboratorsError && (
                        <p className="text-xs text-destructive">
                            No se pudieron cargar los colaboradores.
                        </p>
                    )}

                    {!isLoadingCollaborators &&
                        !isCollaboratorsError &&
                        projectCollaborators.length === 0 && (
                            <p className="text-sm text-muted-foreground py-2">
                                Aún no hay colaboradores en este proyecto.
                            </p>
                        )}

                    {!isLoadingCollaborators &&
                        !isCollaboratorsError &&
                        projectCollaborators.length > 0 && (
                            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                                {projectCollaborators.map((member) => {
                                    const isRemovingThis =
                                        isRemoving &&
                                        removingVars?.userId === member.id

                                    return (
                                        <div
                                            key={member.id}
                                            className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-surface-secondary/70 transition-colors"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <Avatar className="size-10 border border-border/60 shrink-0">
                                                    <AvatarImage
                                                        src={member.avatarUrl}
                                                        alt={member.name}
                                                    />
                                                    <AvatarFallback className="bg-secondary text-secondary-foreground text-xs font-semibold">
                                                        {getInitials(
                                                            member.name
                                                        )}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-semibold text-foreground truncate">
                                                        {member.name}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground truncate">
                                                        @{member.username}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex items-center gap-2 shrink-0">
                                                <Badge
                                                    variant="secondary"
                                                    className="h-auto px-3 py-1 bg-surface-secondary text-muted-foreground text-xs font-medium"
                                                >
                                                    Colaborador
                                                </Badge>
                                                {isManager &&
                                                    (confirmingUserId ===
                                                    member.id ? (
                                                        <div className="flex items-center gap-1">
                                                            <Button
                                                                type="button"
                                                                size="icon-xs"
                                                                aria-label="Confirmar quitar colaborador"
                                                                disabled={
                                                                    isRemovingThis
                                                                }
                                                                onClick={() =>
                                                                    removeCollaborator(
                                                                        {
                                                                            projectId:
                                                                                project.id,
                                                                            userId: member.id,
                                                                        },
                                                                        {
                                                                            onSettled:
                                                                                () =>
                                                                                    setConfirmingUserId(
                                                                                        null
                                                                                    ),
                                                                        }
                                                                    )
                                                                }
                                                                className="size-7 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                            >
                                                                {isRemovingThis ? (
                                                                    <Loader2 className="size-3.5 animate-spin" />
                                                                ) : (
                                                                    <Check className="size-3.5" />
                                                                )}
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                variant="ghost"
                                                                size="icon-xs"
                                                                aria-label="Cancelar"
                                                                disabled={
                                                                    isRemovingThis
                                                                }
                                                                onClick={() =>
                                                                    setConfirmingUserId(
                                                                        null
                                                                    )
                                                                }
                                                                className="size-7 rounded-full bg-surface-secondary text-muted-foreground hover:text-foreground"
                                                            >
                                                                <X className="size-3.5" />
                                                            </Button>
                                                        </div>
                                                    ) : (
                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="xs"
                                                            onClick={() =>
                                                                setConfirmingUserId(
                                                                    member.id
                                                                )
                                                            }
                                                            className="rounded-full bg-destructive/10 text-destructive hover:bg-destructive/20 hover:text-destructive px-3 h-7 text-xs font-semibold"
                                                        >
                                                            <X className="size-3" />
                                                            <span>Quitar</span>
                                                        </Button>
                                                    ))}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        )}
                </div>
            </DialogContent>
        </Dialog>
    )
}
