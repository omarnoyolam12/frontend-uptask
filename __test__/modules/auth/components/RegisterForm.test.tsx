import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { registerAction } from '@/modules/auth/actions/register.action'
import { RegisterForm } from '@/modules/auth/components/RegisterForm'

vi.mock('@/modules/auth/actions/register.action', () => ({
    registerAction: vi.fn(),
}))

const renderRegisterForm = () => {
    const queryClient = new QueryClient({
        defaultOptions: { mutations: { retry: false } },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter initialEntries={['/auth/register']}>
                <Routes>
                    <Route path="/auth/register" element={<RegisterForm />} />
                    <Route
                        path="/auth/confirm-account"
                        element={<div>Confirm Account Page</div>}
                    />
                </Routes>
            </MemoryRouter>
        </QueryClientProvider>
    )
}

describe('RegisterForm (Integration)', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows validation error when passwords do not match', async () => {
        const user = userEvent.setup()
        renderRegisterForm()

        await user.type(
            screen.getByLabelText(/nombre completo/i),
            'Camila Vega'
        )
        await user.type(
            screen.getByLabelText(/nombre de usuario/i),
            'camilavega'
        )
        await user.type(
            screen.getByLabelText(/correo electrónico/i),
            'camila@uptask.app'
        )
        await user.type(screen.getByLabelText(/^contraseña$/i), 'Password123')
        await user.type(
            screen.getByLabelText(/confirmar contraseña/i),
            'OtherPassword123'
        )
        await user.click(screen.getByRole('button', { name: /crear cuenta/i }))

        expect(
            await screen.findByText('Las contraseñas no coinciden')
        ).toBeInTheDocument()
        expect(registerAction).not.toHaveBeenCalled()
    })

    it('displays API error alert when registration fails (e.g. duplicate email)', async () => {
        const user = userEvent.setup()
        vi.mocked(registerAction).mockRejectedValueOnce(
            new ApiError('El correo ya está registrado', 409)
        )

        renderRegisterForm()

        await user.type(
            screen.getByLabelText(/nombre completo/i),
            'Camila Vega'
        )
        await user.type(
            screen.getByLabelText(/nombre de usuario/i),
            'camilavega'
        )
        await user.type(
            screen.getByLabelText(/correo electrónico/i),
            'camila@uptask.app'
        )
        await user.type(screen.getByLabelText(/^contraseña$/i), 'Password123')
        await user.type(
            screen.getByLabelText(/confirmar contraseña/i),
            'Password123'
        )
        await user.click(screen.getByRole('button', { name: /crear cuenta/i }))

        const alert = await screen.findByRole('alert')
        expect(alert).toHaveTextContent('El correo ya está registrado')
    })

    it('navigates to confirm-account on successful registration', async () => {
        const user = userEvent.setup()
        vi.mocked(registerAction).mockResolvedValueOnce({
            success: true,
            message: 'Cuenta creada',
            data: {
                id: 'u1',
                name: 'Camila Vega',
                username: 'camilavega',
                email: 'camila@uptask.app',
                confirmed: false,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        renderRegisterForm()

        await user.type(
            screen.getByLabelText(/nombre completo/i),
            'Camila Vega'
        )
        await user.type(
            screen.getByLabelText(/nombre de usuario/i),
            'camilavega'
        )
        await user.type(
            screen.getByLabelText(/correo electrónico/i),
            'camila@uptask.app'
        )
        await user.type(screen.getByLabelText(/^contraseña$/i), 'Password123')
        await user.type(
            screen.getByLabelText(/confirmar contraseña/i),
            'Password123'
        )
        await user.click(screen.getByRole('button', { name: /crear cuenta/i }))

        await waitFor(() => {
            expect(screen.getByText('Confirm Account Page')).toBeInTheDocument()
        })
    })
})
