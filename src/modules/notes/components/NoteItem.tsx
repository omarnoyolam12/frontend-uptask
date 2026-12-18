import { type KeyboardEvent, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check, MoreHorizontal, Pencil, Trash2, X } from 'lucide-react'
import { useForm } from 'react-hook-form'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import { useAuthStore } from '@/modules/auth/store/auth.store'
import { useDeleteNote } from '../hooks/useDeleteNote'
import { useUpdateNote } from '../hooks/useUpdateNote'
import type { Note } from '../interfaces/note.interface'
import { type NoteFormData, NoteSchema } from '../schemas/note.schema'
import { formatNoteDate, getAuthorInitials } from '../utils/format-note-date'

interface NoteItemProps {
    note: Note
    projectId: string
    taskId: string
}

export const NoteItem = ({ note, projectId, taskId }: NoteItemProps) => {
    const user = useAuthStore((state) => state.user)
    const isAuthor = note.author.id === user?.id

    const [isEditing, setIsEditing] = useState(false)

    const { mutate: updateNote, isPending: isUpdating } = useUpdateNote()
    const { mutate: deleteNote, isPending: isDeleting } = useDeleteNote()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<NoteFormData>({
        resolver: zodResolver(NoteSchema),
        defaultValues: {
            content: note.content,
        },
    })

    const handleStartEdit = () => {
        reset({ content: note.content })
        setIsEditing(true)
    }

    const handleCancelEdit = () => {
        reset({ content: note.content })
        setIsEditing(false)
    }

    const onSubmitEdit = (formData: NoteFormData) => {
        updateNote(
            { projectId, taskId, noteId: note.id, formData },
            {
                onSuccess: () => {
                    setIsEditing(false)
                },
            }
        )
    }

    const handleEditKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === 'Escape') {
            event.preventDefault()
            handleCancelEdit()
        } else if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            handleSubmit(onSubmitEdit)()
        }
    }

    const handleDelete = () => {
        deleteNote({ projectId, taskId, noteId: note.id })
    }

    const formattedDate = formatNoteDate(note.createdAt)

    return (
        <article
            className={cn(
                'flex flex-col gap-2 rounded-xl border p-4 transition-all',
                isAuthor
                    ? 'bg-rose-50/40 border-rose-200/70 hover:border-rose-300'
                    : 'bg-slate-50/70 border-border/70 hover:border-border',
                isDeleting && 'opacity-60 pointer-events-none'
            )}
        >
            {/* Header: Author & Timestamp / Actions */}
            <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar
                        className={cn(
                            'size-8 shrink-0 ring-1 shadow-xs',
                            isAuthor ? 'ring-rose-200' : 'ring-border'
                        )}
                    >
                        <AvatarImage
                            src={note.author.avatarUrl}
                            alt={note.author.name}
                        />
                        <AvatarFallback className="bg-primary/10 text-primary font-semibold text-xs">
                            {getAuthorInitials(note.author.name)}
                        </AvatarFallback>
                    </Avatar>

                    <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[13px] font-semibold text-foreground truncate">
                                {note.author.name}
                            </span>
                            {isAuthor && (
                                <span className="px-1.5 py-0.5 rounded bg-primary text-primary-foreground text-[9px] font-bold uppercase tracking-wider shadow-xs">
                                    Tú
                                </span>
                            )}
                        </div>
                        <span className="text-[11px] text-muted-foreground truncate">
                            @{note.author.username}
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                    {formattedDate && (
                        <span className="text-[11px] font-medium text-muted-foreground whitespace-nowrap">
                            {formattedDate}
                        </span>
                    )}

                    {isAuthor && !isEditing && (
                        <DropdownMenu>
                            <DropdownMenuTrigger
                                aria-label="Opciones de la nota"
                                className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors outline-none cursor-pointer"
                            >
                                <MoreHorizontal className="size-4" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-40">
                                <DropdownMenuItem onClick={handleStartEdit}>
                                    <Pencil />
                                    <span>Editar</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                    variant="destructive"
                                    disabled={isDeleting}
                                    onClick={handleDelete}
                                >
                                    <Trash2 />
                                    <span>Eliminar</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                </div>
            </div>

            {/* Body: Inline Editor or Plain Text Content */}
            {isEditing ? (
                <form
                    onSubmit={handleSubmit(onSubmitEdit)}
                    className="flex flex-col gap-2 pt-1"
                >
                    <Textarea
                        {...register('content')}
                        onKeyDown={handleEditKeyDown}
                        rows={3}
                        disabled={isUpdating}
                        autoFocus
                        aria-label="Editar contenido de la nota"
                        aria-invalid={Boolean(errors.content)}
                        className="w-full min-h-19 bg-card text-foreground text-[13px] rounded-xl p-2.5 resize-none border border-border focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary shadow-xs"
                    />
                    {errors.content && (
                        <p className="text-[12px] font-medium text-destructive">
                            {errors.content.message}
                        </p>
                    )}
                    <div className="flex items-center justify-end gap-2">
                        <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            disabled={isUpdating}
                            onClick={handleCancelEdit}
                            className="h-7 px-2.5 text-[12px] gap-1"
                        >
                            <X className="size-3.5" />
                            <span>Cancelar</span>
                        </Button>
                        <Button
                            type="submit"
                            size="sm"
                            disabled={isUpdating}
                            className="h-7 px-3 text-[12px] gap-1"
                        >
                            {isUpdating ? (
                                <Spinner className="size-3.5" />
                            ) : (
                                <>
                                    <Check className="size-3.5" />
                                    <span>Guardar</span>
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            ) : (
                <p className="text-[13px] text-foreground/85 leading-relaxed pt-1 whitespace-pre-wrap wrap-break-word">
                    {note.content}
                </p>
            )}
        </article>
    )
}
