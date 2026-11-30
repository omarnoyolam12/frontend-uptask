import { CircleCheck } from 'lucide-react'

export const Logo = () => {
    return (
        <header className="mb-6 flex items-center gap-2">
            <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-card">
                <CircleCheck className="size-7" />
            </div>
            <span className="text-4xl font-bold tracking-tight text-foreground">
                UpTask
            </span>
        </header>
    )
}
