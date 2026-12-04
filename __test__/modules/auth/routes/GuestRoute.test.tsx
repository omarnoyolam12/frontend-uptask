import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { GuestRoute } from '@/modules/auth/routes/GuestRoute'

const mockUseAuth = vi.fn()

vi.mock('@/modules/auth/hooks/useAuth', () => ({
    useAuth: () => mockUseAuth(),
}))

vi.mock('@/components/shared/SpinnerFullPage', () => ({
    SpinnerFullPage: () => (
        <div data-testid="spinner-full-page">Cargando...</div>
    ),
}))

const renderGuestRoutes = () =>
    render(
        <MemoryRouter initialEntries={['/auth/login']}>
            <Routes>
                <Route path="/" element={<div>Home Dashboard</div>} />
                <Route element={<GuestRoute />}>
                    <Route
                        path="/auth/login"
                        element={<div>Guest Login Form</div>}
                    />
                </Route>
            </Routes>
        </MemoryRouter>
    )

describe('GuestRoute', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows SpinnerFullPage while checking session', () => {
        mockUseAuth.mockReturnValue({
            data: undefined,
            isLoading: true,
        })

        renderGuestRoutes()

        expect(screen.getByTestId('spinner-full-page')).toBeInTheDocument()
    })

    it('redirects authenticated users to /', () => {
        mockUseAuth.mockReturnValue({
            data: { accessToken: 'token', user: { id: 'u1' } },
            isLoading: false,
        })

        renderGuestRoutes()

        expect(screen.getByText('Home Dashboard')).toBeInTheDocument()
    })

    it('renders guest route when there is no active session', () => {
        mockUseAuth.mockReturnValue({
            data: undefined,
            isLoading: false,
        })

        renderGuestRoutes()

        expect(screen.getByText('Guest Login Form')).toBeInTheDocument()
    })
})
