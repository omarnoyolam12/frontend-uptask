export const Footer = () => {
    return (
        <footer className="mt-6 flex items-center gap-4 text-[13px] font-medium text-secondary-foreground/70 dark:text-muted-foreground">
            <a href="#" className="transition-colors hover:text-primary">
                Términos
            </a>
            <span aria-hidden="true">·</span>
            <a href="#" className="transition-colors hover:text-primary">
                Privacidad
            </a>
            <span aria-hidden="true">·</span>
            <a href="#" className="transition-colors hover:text-primary">
                Ayuda
            </a>
        </footer>
    )
}
