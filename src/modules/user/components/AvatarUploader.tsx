import { useRef, type ChangeEvent } from 'react'
import { BadgeCheck, Calendar, Camera, Loader2, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { getInitials } from '@/modules/projects/utils/navigation.config'

import { useRemoveAvatar, useUploadAvatar } from '../hooks'
import type { User } from '../interfaces/user.interface'
import { AVATAR_ALLOWED_TYPES, AvatarSchema } from '../schemas/avatar.schema'
import { formatMemberSince } from '../utils/format-member-size'

interface AvatarUploaderProps {
    user: User
}

export const AvatarUploader = ({ user }: AvatarUploaderProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null)
    const { mutate: uploadAvatar, isPending: isUploading } = useUploadAvatar()
    const { mutate: removeAvatar, isPending: isRemoving } = useRemoveAvatar()

    const isMutating = isUploading || isRemoving
    const memberSince = formatMemberSince(user.createdAt)

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (!file) return

        const validation = AvatarSchema.safeParse({ file })
        if (!validation.success) {
            toast.error(
                validation.error.issues[0]?.message ??
                    'Archivo de imagen no válido'
            )
            return
        }

        uploadAvatar(validation.data.file)
    }

    return (
        <section className="relative overflow-hidden rounded-xl border border-border/80 bg-card p-6 shadow-card lg:p-8">
            <div className="pointer-events-none absolute -top-24 -right-20 size-80 rounded-full bg-primary/5 blur-3xl" />

            <div className="relative z-10 flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
                <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                    <div className="relative shrink-0">
                        <Avatar className="size-24 shadow-md ring-4 ring-background sm:size-28">
                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                            <AvatarFallback className="bg-primary/10 text-2xl font-semibold text-primary">
                                {getInitials(user.name)}
                            </AvatarFallback>
                        </Avatar>
                        <span
                            className="absolute right-1 bottom-1 size-5 rounded-full border-[3px] border-background bg-status-completed-dot shadow-xs"
                            title="En línea"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                                <h2 className="text-xl font-semibold text-foreground">
                                    {user.name}
                                </h2>
                                {user.isConfirmed && (
                                    <span className="inline-flex items-center gap-1 rounded-full bg-status-completed-bg px-2.5 py-0.5 text-xs font-medium text-status-completed-fg">
                                        <BadgeCheck className="size-3.5" />
                                        Verificada
                                    </span>
                                )}
                            </div>
                            <p className="mt-1 flex flex-wrap items-center gap-2.5 text-sm text-muted-foreground">
                                <span>@{user.username}</span>
                                <span className="size-1 rounded-full bg-border" />
                                <span>{user.email}</span>
                            </p>
                        </div>

                        {memberSince && (
                            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                                <Calendar className="size-3.5" />
                                <span>Miembro desde {memberSince}</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 border-t border-border/80 pt-4 xl:border-t-0 xl:pt-0">
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept={AVATAR_ALLOWED_TYPES.join(',')}
                        className="hidden"
                        onChange={handleFileChange}
                        disabled={isMutating}
                    />
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={isMutating}
                        onClick={() => fileInputRef.current?.click()}
                        className="rounded-full"
                    >
                        {isUploading ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <Camera className="size-4" />
                        )}
                        <span>Cambiar foto de perfil</span>
                    </Button>

                    {user.avatarUrl && (
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            disabled={isMutating}
                            onClick={() => removeAvatar()}
                            className="rounded-full text-destructive hover:bg-destructive/10 hover:text-destructive"
                        >
                            {isRemoving ? (
                                <Loader2 className="size-4 animate-spin" />
                            ) : (
                                <Trash2 className="size-4" />
                            )}
                            <span>Eliminar foto</span>
                        </Button>
                    )}
                </div>
            </div>
        </section>
    )
}
