import type { KeyboardEvent } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { Info, Send } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'
import { useCreateNote } from '../hooks/useCreateNote'
import { type NoteFormData, NoteSchema } from '../schemas/note.schema'

interface NoteComposerProps {
    projectId: string
    taskId: string
}

export const NoteComposer = ({ projectId, taskId }: NoteComposerProps) => {
    const { mutate: createNote, isPending } = useCreateNote()

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<NoteFormData>({
        resolver: zodResolver(NoteSchema),
        defaultValues: {
            content: '',
        },
    })

    const onSubmit = (formData: NoteFormData) => {
        if (isPending) return
        createNote(
            { projectId, taskId, formData },
            {
                onSuccess: () => {
                    reset({ content: '' })
                },
            }
        )
    }

    const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            handleSubmit(onSubmit)()
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2">
            <div className="relative flex flex-col">
                <Controller
                    name="content"
                    control={control}
                    render={({ field }) => (
                        <Textarea
                            {...field}
                            onKeyDown={handleKeyDown}
                            rows={3}
                            readOnly={isPending}
                            placeholder="Escribe una nota para el equipo…"
                            aria-label="Escribir una nota"
                            aria-invalid={Boolean(errors.content)}
                            className="w-full min-h-22 bg-slate-50 hover:bg-card focus:bg-card text-foreground placeholder:text-muted-foreground text-[13px] rounded-xl p-3 pb-12 resize-none border border-border focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary shadow-xs transition-all read-only:opacity-60"
                        />
                    )}
                />
                <div className="absolute right-2.5 bottom-2.5">
                    <Button
                        type="submit"
                        size="sm"
                        disabled={isPending}
                        className="h-8 px-3.5 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 text-[12px] font-semibold shadow-sm gap-1.5"
                    >
                        {isPending ? (
                            <Spinner className="size-3.5" />
                        ) : (
                            <>
                                <span>Enviar</span>
                                <Send className="size-3.5" />
                            </>
                        )}
                    </Button>
                </div>
            </div>

            {errors.content && (
                <p className="text-[12px] font-medium text-destructive px-1">
                    {errors.content.message}
                </p>
            )}

            <div className="flex items-center justify-between text-[11px] text-muted-foreground px-1 pt-0.5">
                <span className="flex items-center gap-1">
                    <Info className="size-3.5 shrink-0" />
                    Presiona Enter para enviar
                </span>
                <span className="hidden sm:inline">
                    Shift + Enter para salto de línea
                </span>
            </div>
        </form>
    )
}
