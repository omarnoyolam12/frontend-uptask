import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { toast } from 'sonner'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'

import { resetPasswordAction } from '@/modules/auth/actions/reset-password.action'
import { ResetPasswordPage } from '@/modules/auth/pages/ResetPasswordPage'

vi.mock('@/modules/auth/actions/reset-password.action', () => ({
    resetPasswordAction: vi.fn(),
}))

vi.mock('sonner', () => ({
    toast: {
        success: vi.fn(),
    },
}))

beforeAll(() => {
    if (!globalThis.ResizeObserver) {
        globalThis.ResizeObserver = class ResizeObserver {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
    }
    if (!document.elementFromPoint) {
        document.elementFromPoint = () => null
    }
})

const LocationDisplay = () => {
    const location = useLocation()
    return <span data-testid="pathname">{location.pathname}</span>
}

const renderResetPasswordPage = (state?: { email?: string }) => {
    const queryClient = new QueryClient({
        defaultOptions: {
            mutations: { retry: false },
        },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter
                initialEntries={[{ pathname: '/auth/reset-password', state }]}
            >
                <Routes>
                    <Route
                        path="/auth/reset-password"
                        element={<ResetPasswordPage />}
                    />
                    <Route path="/auth/login" element={<LocationDisplay />} />
                    <Route
                        path="/auth/forgot-password"
                        element={<LocationDisplay />}
                    />
                </Routes>
            </MemoryRouter>
        </QueryClientProvider>
    )
}

describe('ResetPasswordPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('muestra advertencia y deshabilita el envío cuando no hay correo en state', () => {
        renderResetPasswordPage()

        expect(screen.getByRole('alert')).toHaveTextContent(
            'No se detectó un correo electrónico para restablecer la contraseña.'
        )
        expect(
            screen.getByRole('link', { name: 'Solicitar código primero' })
        ).toHaveAttribute('href', '/auth/forgot-password')
        expect(
            screen.getByRole('button', { name: 'Actualizar contraseña' })
        ).toBeDisabled()
    })

    it('permite alternar la visibilidad de las contraseñas', async () => {
        const user = userEvent.setup()
        renderResetPasswordPage({ email: 'usuario@uptask.es' })

        const newPasswordInput = screen.getByLabelText('Nueva contraseña')
        const confirmPasswordInput = screen.getByLabelText(
            'Confirmar nueva contraseña'
        )

        expect(newPasswordInput).toHaveAttribute('type', 'password')
        expect(confirmPasswordInput).toHaveAttribute('type', 'password')

        await user.click(
            screen.getByRole('button', {
                name: 'Mostrar u ocultar nueva contraseña',
            })
        )
        await user.click(
            screen.getByRole('button', {
                name: 'Mostrar u ocultar confirmación de contraseña',
            })
        )

        expect(newPasswordInput).toHaveAttribute('type', 'text')
        expect(confirmPasswordInput).toHaveAttribute('type', 'text')
    })

    it('muestra errores de validación cuando los campos son inválidos', async () => {
        const user = userEvent.setup()
        renderResetPasswordPage({ email: 'usuario@uptask.es' })

        await user.type(
            screen.getByLabelText('Nueva contraseña'),
            'Password123'
        )
        await user.type(
            screen.getByLabelText('Confirmar nueva contraseña'),
            'Diferente123'
        )
        await user.click(
            screen.getByRole('button', { name: 'Actualizar contraseña' })
        )

        expect(
            await screen.findByText(
                'El código debe tener exactamente 6 dígitos'
            )
        ).toBeInTheDocument()
        expect(
            screen.getByText('Las contraseñas no coinciden')
        ).toBeInTheDocument()
        expect(resetPasswordAction).not.toHaveBeenCalled()
    })

    it('envía el código y nueva contraseña, muestra toast y redirige a login', async () => {
        const user = userEvent.setup()
        vi.mocked(resetPasswordAction).mockResolvedValueOnce({
            message: 'Contraseña actualizada',
        })

        renderResetPasswordPage({ email: 'usuario@uptask.es' })

        const otpInput = screen.getByLabelText('Código de verificación')
        await user.type(otpInput, '482910')
        await user.type(
            screen.getByLabelText('Nueva contraseña'),
            'Password123'
        )
        await user.type(
            screen.getByLabelText('Confirmar nueva contraseña'),
            'Password123'
        )
        await user.click(
            screen.getByRole('button', { name: 'Actualizar contraseña' })
        )

        await waitFor(() => {
            expect(resetPasswordAction).toHaveBeenCalledWith({
                email: 'usuario@uptask.es',
                code: '482910',
                newPassword: 'Password123',
            })
        })

        expect(toast.success).toHaveBeenCalledWith(
            'Contraseña actualizada, inicia sesión'
        )
        expect(await screen.findByTestId('pathname')).toHaveTextContent(
            '/auth/login'
        )
    })

    it('muestra mensaje de error cuando el código es inválido o expirado', async () => {
        const user = userEvent.setup()
        vi.mocked(resetPasswordAction).mockRejectedValueOnce(
            new Error('Código inválido o expirado')
        )

        renderResetPasswordPage({ email: 'usuario@uptask.es' })

        await user.type(
            screen.getByLabelText('Código de verificación'),
            '482910'
        )
        await user.type(
            screen.getByLabelText('Nueva contraseña'),
            'Password123'
        )
        await user.type(
            screen.getByLabelText('Confirmar nueva contraseña'),
            'Password123'
        )
        await user.click(
            screen.getByRole('button', { name: 'Actualizar contraseña' })
        )

        expect(await screen.findByRole('alert')).toHaveTextContent(
            'Código inválido o expirado'
        )
    })
})
