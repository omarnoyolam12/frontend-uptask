import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { loginAction } from '@/modules/auth/actions/login.action'
import { LoginForm } from '@/modules/auth/components/LoginForm'
import { useAuthStore } from '@/modules/auth/store/auth.store'

vi.mock('@/modules/auth/actions/login.action', () => ({
    loginAction: vi.fn(),
}))

const renderLoginForm = () => {
    const queryClient = new QueryClient({
        defaultOptions: { mutations: { retry: false } },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter initialEntries={['/auth/login']}>
                <Routes>
                    <Route path="/auth/login" element={<LoginForm />} />
                    <Route path="/dashboard" element={<div>Dashboard</div>} />
                    <Route
                        path="/auth/confirm-account"
                        element={<div>Confirm Account</div>}
                    />
                </Routes>
            </MemoryRouter>
        </QueryClientProvider>
    )
}

describe('LoginForm (Integration)', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        useAuthStore.setState({ accessToken: null, user: null })
    })

    it('shows validation errors when submitting empty form', async () => {
        const user = userEvent.setup()
        renderLoginForm()

        await user.click(
            screen.getByRole('button', { name: /iniciar sesión/i })
        )

        expect(
            await screen.findByText('El email no tiene un formato válido')
        ).toBeInTheDocument()
        expect(
            screen.getByText('La contraseña es requerida')
        ).toBeInTheDocument()
        expect(loginAction).not.toHaveBeenCalled()
    })

    it('submits valid credentials, stores session and navigates to dashboard', async () => {
        const user = userEvent.setup()
        vi.mocked(loginAction).mockResolvedValueOnce({
            success: true,
            message: 'OK',
            data: {
                accessToken: 'token-xyz',
                user: {
                    id: 'u1',
                    name: 'Camila',
                    username: 'camilavega',
                    email: 'camila@uptask.app',
                    confirmed: true,
                    createdAt: new Date(),
                    updatedAt: new Date(),
                },
            },
        })

        renderLoginForm()

        await user.type(
            screen.getByLabelText(/correo electrónico/i),
            'camila@uptask.app'
        )
        await user.type(screen.getByLabelText(/^contraseña$/i), 'Password123')
        await user.click(
            screen.getByRole('button', { name: /iniciar sesión/i })
        )

        await waitFor(() => {
            expect(screen.getByText('Dashboard')).toBeInTheDocument()
        })
        expect(useAuthStore.getState().accessToken).toBe('token-xyz')
    })

    it('displays alert banner when API returns invalid credentials (401)', async () => {
        const user = userEvent.setup()
        vi.mocked(loginAction).mockRejectedValueOnce(
            new ApiError('Credenciales inválidas', 401)
        )

        renderLoginForm()

        await user.type(
            screen.getByLabelText(/correo electrónico/i),
            'camila@uptask.app'
        )
        await user.type(screen.getByLabelText(/^contraseña$/i), 'WrongPass123')
        await user.click(
            screen.getByRole('button', { name: /iniciar sesión/i })
        )

        const alert = await screen.findByRole('alert')
        expect(alert).toHaveTextContent('Credenciales inválidas')
    })

    it('redirects to confirm-account when API returns 403 unconfirmed account', async () => {
        const user = userEvent.setup()
        vi.mocked(loginAction).mockRejectedValueOnce(
            new ApiError('Cuenta no confirmada', 403)
        )

        renderLoginForm()

        await user.type(
            screen.getByLabelText(/correo electrónico/i),
            'camila@uptask.app'
        )
        await user.type(screen.getByLabelText(/^contraseña$/i), 'Password123')
        await user.click(
            screen.getByRole('button', { name: /iniciar sesión/i })
        )

        await waitFor(() => {
            expect(screen.getByText('Confirm Account')).toBeInTheDocument()
        })
    })
})
