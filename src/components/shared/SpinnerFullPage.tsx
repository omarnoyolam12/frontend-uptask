import { cn } from 'cn'
import { Spinner } from '@/components/ui/spinner'

interface SpinnerFullPageProps {
    message?: string
    className?: string
}

/**
 * Full-viewport centered loading indicator used while verifying initial app state (e.g., session check).
 */
export function SpinnerFullPage({
    message = 'Verificando sesión...',
    className,
}: SpinnerFullPageProps) {
    return (
        <div
            role="status"
            aria-live="polite"
            aria-busy="true"
            className={cn(
                'fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-background',
                className
            )}
        >
            <Spinner className="size-10 text-primary" aria-hidden="true" />
            {message ? (
                <p className="text-sm font-medium text-muted-foreground">
                    {message}
                </p>
            ) : (
                <span className="sr-only">Cargando...</span>
            )}
        </div>
    )
}
