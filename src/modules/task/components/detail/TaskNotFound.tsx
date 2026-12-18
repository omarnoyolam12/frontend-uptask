import { ArrowLeft, FileQuestion } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'

interface TaskNotFoundProps {
    projectId?: string
}

export const TaskNotFound = ({ projectId }: TaskNotFoundProps) => {
    const backUrl = projectId ? `/projects/${projectId}` : '/dashboard'
    const backLabel = projectId ? 'Volver al tablero' : 'Volver a mis proyectos'

    return (
        <div className="rounded-3xl border border-border bg-card p-8 sm:p-10 text-center flex flex-col items-center gap-4 shadow-card">
            <div className="w-12 h-12 rounded-2xl bg-tint-rose border border-primary/20 flex items-center justify-center text-primary">
                <FileQuestion className="size-6" />
            </div>
            <div className="space-y-1.5 max-w-md">
                <h1 className="text-xl font-bold text-foreground">
                    Tarea no encontrada
                </h1>
                <p className="text-sm text-muted-foreground">
                    La tarea que buscas no existe, fue eliminada o no tienes
                    permisos para verla.
                </p>
            </div>
            <Button
                variant="outline"
                render={<Link to={backUrl} />}
                className="rounded-xl mt-1"
            >
                <ArrowLeft className="size-4" />
                <span>{backLabel}</span>
            </Button>
        </div>
    )
}
