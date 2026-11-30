import { useRef, type ClipboardEvent, type KeyboardEvent } from 'react'
import {
    AlertCircle,
    ArrowRight,
    CheckCircle2,
    Loader2,
    Mail,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useConfirmAccount } from '../hooks/useConfirmAccount'

const OTP_LENGTH = 6
const OTP_INDICES = Array.from({ length: OTP_LENGTH }, (_, i) => i)

export const OtpForm = () => {
    const inputRefs = useRef<Array<HTMLInputElement | null>>([])

    const {
        register,
        code,
        setValue,
        errors,
        onSubmit,
        hasInitialEmail,
        isPending,
        isSuccess,
        errorMessage,
        successMessage,
    } = useConfirmAccount()

    const digits = OTP_INDICES.map((index) => code[index] ?? '')

    const updateCode = (nextDigits: string[]) => {
        const nextCode = nextDigits.join('')
        setValue('code', nextCode, {
            shouldDirty: true,
            shouldValidate: Boolean(errors.code),
        })
    }

    const focusInput = (index: number) => {
        if (index >= 0 && index < OTP_LENGTH) {
            inputRefs.current[index]?.focus()
        }
    }

    const handleDigitChange = (index: number, value: string) => {
        const cleaned = value.replace(/\D/g, '')
        if (!cleaned) {
            const nextDigits = [...digits]
            nextDigits[index] = ''
            updateCode(nextDigits)
            return
        }

        // Handle multi-character input (e.g. mobile autofill)
        if (cleaned.length > 1) {
            const nextDigits = [...digits]
            cleaned
                .slice(0, OTP_LENGTH - index)
                .split('')
                .forEach((char, offset) => {
                    nextDigits[index + offset] = char
                })
            updateCode(nextDigits)
            focusInput(Math.min(index + cleaned.length, OTP_LENGTH - 1))
            return
        }

        const nextDigits = [...digits]
        nextDigits[index] = cleaned
        updateCode(nextDigits)
        focusInput(index + 1)
    }

    const handleKeyDown = (
        index: number,
        e: KeyboardEvent<HTMLInputElement>
    ) => {
        if (e.key === 'Backspace') {
            if (digits[index]) {
                const nextDigits = [...digits]
                nextDigits[index] = ''
                updateCode(nextDigits)
            } else if (index > 0) {
                const nextDigits = [...digits]
                nextDigits[index - 1] = ''
                updateCode(nextDigits)
                focusInput(index - 1)
            }
            e.preventDefault()
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault()
            focusInput(index - 1)
        } else if (e.key === 'ArrowRight') {
            e.preventDefault()
            focusInput(index + 1)
        }
    }

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        const pasted = e.clipboardData
            .getData('text')
            .replace(/\D/g, '')
            .slice(0, OTP_LENGTH)

        if (!pasted) return

        e.preventDefault()
        const nextDigits = OTP_INDICES.map((index) => pasted[index] ?? '')
        updateCode(nextDigits)
        focusInput(Math.min(pasted.length, OTP_LENGTH - 1))
    }

    return (
        <form
            className="flex w-full flex-col items-center"
            onSubmit={onSubmit}
            noValidate
        >
            {errorMessage && (
                <div
                    role="alert"
                    className="mb-4 flex w-full items-center gap-2 rounded-xl border border-destructive/20 bg-destructive/10 px-3.5 py-2.5 text-left text-xs font-medium text-destructive"
                >
                    <AlertCircle className="size-4 shrink-0" />
                    <span>{errorMessage}</span>
                </div>
            )}

            {successMessage && (
                <div
                    role="status"
                    className="mb-4 flex w-full items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-2.5 text-left text-xs font-medium text-emerald-600 dark:text-emerald-400"
                >
                    <CheckCircle2 className="size-4 shrink-0" />
                    <span>{successMessage}</span>
                </div>
            )}

            {!hasInitialEmail && (
                <div className="mb-4 flex w-full flex-col gap-1.5 text-left">
                    <Label
                        htmlFor="email"
                        className="text-[13px] font-medium text-foreground"
                    >
                        Correo electrónico
                    </Label>
                    <div className="relative flex items-center">
                        <Mail className="pointer-events-none absolute left-3.5 size-4.75 text-muted-foreground" />
                        <Input
                            id="email"
                            type="email"
                            placeholder="camila@uptask.app"
                            autoComplete="email"
                            aria-invalid={!!errors.email}
                            className="h-11 rounded-xl border-transparent bg-surface pr-3.5 pl-10 text-sm text-foreground shadow-sm transition-all duration-200 placeholder:text-muted-foreground/70 focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/20 dark:bg-surface dark:focus-visible:bg-card"
                            {...register('email')}
                        />
                    </div>
                    {errors.email && (
                        <p className="text-xs font-medium text-destructive">
                            {errors.email.message}
                        </p>
                    )}
                </div>
            )}

            <div className="mb-6 flex w-full flex-col items-center gap-2">
                <div className="flex w-full items-center justify-center gap-2 sm:gap-2.5">
                    {OTP_INDICES.map((index) => (
                        <Input
                            key={index}
                            ref={(el) => {
                                inputRefs.current[index] = el
                            }}
                            type="text"
                            inputMode="numeric"
                            autoComplete={index === 0 ? 'one-time-code' : 'off'}
                            maxLength={OTP_LENGTH}
                            value={digits[index]}
                            onChange={(e) =>
                                handleDigitChange(index, e.target.value)
                            }
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            onPaste={handlePaste}
                            aria-label={`Dígito ${index + 1}`}
                            aria-invalid={!!errors.code}
                            disabled={isPending || isSuccess}
                            className="h-13 w-11 rounded-xl border-transparent bg-surface-low p-0 text-center text-xl font-bold text-foreground shadow-sm transition-all focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/40 sm:h-14 sm:w-12 dark:bg-surface-low dark:focus-visible:bg-card"
                        />
                    ))}
                </div>
                {errors.code && (
                    <p className="text-xs font-medium text-destructive">
                        {errors.code.message}
                    </p>
                )}
            </div>

            <Button
                type="submit"
                size="lg"
                disabled={isPending || isSuccess}
                className="mb-4 h-12 w-full rounded-full text-base font-semibold shadow-md shadow-primary/20 transition-all hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99]"
            >
                {isPending ? (
                    <>
                        <Loader2 className="size-5 animate-spin" />
                        <span>Confirmando cuenta...</span>
                    </>
                ) : (
                    <>
                        <span>Confirmar cuenta</span>
                        <ArrowRight className="size-5" />
                    </>
                )}
            </Button>
        </form>
    )
}
