import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const OTP_DIGITS = [1, 2, 3, 4, 5, 6]

export const OtpForm = () => {
    return (
        <form
            className="flex w-full flex-col items-center"
            onSubmit={(e) => e.preventDefault()}
        >
            <div className="mb-6 flex w-full items-center justify-center gap-2 sm:gap-2.5">
                {OTP_DIGITS.map((digit) => (
                    <Input
                        key={digit}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        aria-label={`Dígito ${digit}`}
                        className="h-13 w-11 rounded-xl border-transparent bg-surface-low p-0 text-center text-xl font-bold text-foreground shadow-sm transition-all focus-visible:border-transparent focus-visible:bg-card focus-visible:ring-2 focus-visible:ring-primary/40 sm:h-14 sm:w-12 dark:bg-surface-low dark:focus-visible:bg-card"
                    />
                ))}
            </div>

            <Button
                type="submit"
                size="lg"
                className="mb-4 h-12 w-full rounded-full text-base font-semibold shadow-md shadow-primary/20 transition-all hover:shadow-lg hover:shadow-primary/30 active:scale-[0.99]"
            >
                <span>Confirmar cuenta</span>
                <ArrowRight className="size-5" />
            </Button>
        </form>
    )
}
