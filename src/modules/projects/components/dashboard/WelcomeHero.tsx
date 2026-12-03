import { Plus, SlidersHorizontal } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/modules/auth/store/auth.store'

interface WelcomeHeroProps {
    onCreateProject?: () => void
    onToggleFilters?: () => void
}

export const WelcomeHero = ({
    onCreateProject,
    onToggleFilters,
}: WelcomeHeroProps) => {
    const user = useAuthStore((state) => state.user)
    const firstName = user?.name?.trim().split(/\s+/)[0] || 'Usuario'

    return (
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 bg-card p-7 rounded-3xl border border-border/80 shadow-card">
            <div className="space-y-1.5 max-w-2xl">
                <h1 className="text-[26px] lg:text-[28px] font-bold text-foreground tracking-tight flex items-center gap-2">
                    Hola, {firstName} <span className="text-[26px]">👋</span>
                </h1>
                <p className="text-[14px] lg:text-[15px] text-muted-foreground leading-relaxed">
                    Organiza tus proyectos, gestiona colaboradores y mantén a tu
                    equipo sincronizado con métricas en tiempo real.
                </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
                <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Filtros rápidos"
                    onClick={onToggleFilters}
                    className="w-11 h-11 rounded-full bg-surface-secondary text-foreground/70 hover:text-foreground hover:bg-accent"
                >
                    <SlidersHorizontal className="size-5" />
                </Button>
                <Button
                    type="button"
                    onClick={onCreateProject}
                    className="h-11 px-6 rounded-full bg-primary hover:bg-primary-container text-primary-foreground font-semibold text-[14px] gap-2 shadow-lg shadow-primary/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                    <Plus className="size-5" />
                    <span>Nuevo proyecto</span>
                </Button>
            </div>
        </section>
    )
}
