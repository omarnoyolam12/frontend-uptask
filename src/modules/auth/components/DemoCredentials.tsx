import { useState } from 'react'
import { Check, Copy, Info } from 'lucide-react'

const DEMO_CREDENTIALS = [
    {
        id: 'email',
        label: 'Correo',
        value: 'prueba@uptask.com',
        copyAriaLabel: 'Copiar correo de prueba',
    },
    {
        id: 'password',
        label: 'Contraseña',
        value: 'Prueba_1234',
        copyAriaLabel: 'Copiar contraseña de prueba',
    },
] as const

type CopiedField = (typeof DEMO_CREDENTIALS)[number]['id'] | null

export const DemoCredentials = () => {
    const [copiedField, setCopiedField] = useState<CopiedField>(null)

    const handleCopy = async (
        value: string,
        field: Exclude<CopiedField, null>
    ) => {
        try {
            await navigator.clipboard.writeText(value)
            setCopiedField(field)
            setTimeout(() => {
                setCopiedField((prev) => (prev === field ? null : prev))
            }, 1500)
        } catch {
            // Ignorar si el portapapeles no está disponible
        }
    }

    return (
        <aside
            aria-label="Credenciales de prueba"
            className="mt-4 w-full max-w-120 rounded-xl border border-primary/20 bg-card/80 p-4 shadow-sm backdrop-blur-xs"
        >
            <div className="flex items-start gap-2.5">
                <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Info className="size-4" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div>
                        <p className="text-xs font-semibold tracking-wide text-foreground uppercase">
                            Cuenta de prueba
                        </p>
                        <p className="mt-0.5 text-xs text-secondary-foreground/75 dark:text-muted-foreground">
                            ¿Quieres explorar la app? Usa estas credenciales
                            para ingresar:
                        </p>
                    </div>

                    <div className="flex flex-col gap-1.5 text-xs">
                        {DEMO_CREDENTIALS.map(
                            ({ id, label, value, copyAriaLabel }) => {
                                const isCopied = copiedField === id

                                return (
                                    <div
                                        key={id}
                                        className="flex items-center justify-between gap-2 rounded-lg bg-surface px-3 py-1.5 dark:bg-surface-low"
                                    >
                                        <div className="flex min-w-0 items-center gap-1.5">
                                            <span className="font-medium text-muted-foreground">
                                                {label}:
                                            </span>
                                            <code className="truncate font-mono font-semibold text-foreground">
                                                {value}
                                            </code>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleCopy(value, id)
                                            }
                                            aria-label={copyAriaLabel}
                                            className="flex shrink-0 cursor-pointer items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-primary transition-colors hover:bg-primary/10"
                                        >
                                            {isCopied ? (
                                                <>
                                                    <Check className="size-3.5" />
                                                    <span>Copiado</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Copy className="size-3.5" />
                                                    <span>Copiar</span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                )
                            }
                        )}
                    </div>
                </div>
            </div>
        </aside>
    )
}
