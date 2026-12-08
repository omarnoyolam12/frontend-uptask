import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'

export const ProjectNotFound = () => {
    return (
        <div className="rounded-3xl border border-border bg-card p-8 text-center space-y-4">
            <h1 className="text-xl font-bold text-foreground">
                Proyecto no encontrado
            </h1>
            <p className="text-sm text-muted-foreground">
                No se pudo cargar la información del proyecto solicitado.
            </p>
            <Button
                variant="outline"
                render={<Link to="/dashboard" />}
                className="rounded-full"
            >
                <ArrowLeft className="size-4" />
                <span>Volver a mis proyectos</span>
            </Button>
        </div>
    )
}
