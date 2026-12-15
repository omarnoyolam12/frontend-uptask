import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { forgotPasswordAction } from '@/modules/auth/actions/forgot-password.action'
import { ForgotPasswordPage } from '@/modules/auth/pages/ForgotPasswordPage'

vi.mock('@/modules/auth/actions/forgot-password.action', () => ({
    forgotPasswordAction: vi.fn(),
}))

const LocationDisplay = () => {
    const location = useLocation()
    return (
        <div>
            <span data-testid="pathname">{location.pathname}</span>
            <span data-testid="state-email">
                {(location.state as { email?: string } | null)?.email ?? ''}
            </span>
        </div>
    )
}

const renderForgotPasswordPage = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            mutations: { retry: false },
        },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter initialEntries={['/auth/forgot-password']}>
                <Routes>
                    <Route
                        path="/auth/forgot-password"
                        element={<ForgotPasswordPage />}
                    />
                    <Route
                        path="/auth/reset-password"
                        element={<LocationDisplay />}
                    />
                    <Route path="/auth/login" element={<LocationDisplay />} />
                </Routes>
            </MemoryRouter>
        </QueryClientProvider>
    )
}

describe('ForgotPasswordPage', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('renderiza el formulario de recuperación y el enlace a iniciar sesión', () => {
        renderForgotPasswordPage()

        expect(
            screen.getByRole('heading', { name: '¿Olvidaste tu contraseña?' })
        ).toBeInTheDocument()
        expect(screen.getByLabelText('Correo electrónico')).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: 'Enviar código' })
        ).toBeInTheDocument()
        expect(
            screen.getByText(
                'Si existe una cuenta con ese correo, te enviamos un código'
            )
        ).toBeInTheDocument()
        expect(
            screen.getByRole('link', { name: /Iniciar sesión/i })
        ).toHaveAttribute('href', '/auth/login')
    })

    it('muestra error de validación cuando el correo es inválido', async () => {
        const user = userEvent.setup()
        renderForgotPasswordPage()

        await user.type(screen.getByLabelText('Correo electrónico'), 'invalido')
        await user.click(screen.getByRole('button', { name: 'Enviar código' }))

        expect(
            await screen.findByText('El email no tiene un formato válido')
        ).toBeInTheDocument()
        expect(forgotPasswordAction).not.toHaveBeenCalled()
    })

    it('envía el correo y redirige a /auth/reset-password con el email en state', async () => {
        const user = userEvent.setup()
        vi.mocked(forgotPasswordAction).mockResolvedValueOnce({
            message: 'Código enviado',
        })

        renderForgotPasswordPage()

        await user.type(
            screen.getByLabelText('Correo electrónico'),
            'Usuario@UpTask.es'
        )
        await user.click(screen.getByRole('button', { name: 'Enviar código' }))

        await waitFor(() => {
            expect(forgotPasswordAction).toHaveBeenCalledWith({
                email: 'usuario@uptask.es',
            })
        })

        expect(await screen.findByTestId('pathname')).toHaveTextContent(
            '/auth/reset-password'
        )
        expect(screen.getByTestId('state-email')).toHaveTextContent(
            'usuario@uptask.es'
        )
    })

    it('muestra el mensaje de error si la petición falla', async () => {
        const user = userEvent.setup()
        vi.mocked(forgotPasswordAction).mockRejectedValueOnce(
            new Error('Demasiados intentos, espera unos minutos')
        )

        renderForgotPasswordPage()

        await user.type(
            screen.getByLabelText('Correo electrónico'),
            'usuario@uptask.es'
        )
        await user.click(screen.getByRole('button', { name: 'Enviar código' }))

        expect(await screen.findByRole('alert')).toHaveTextContent(
            'Demasiados intentos, espera unos minutos'
        )
    })
})
