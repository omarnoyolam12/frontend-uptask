import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ProtectedRoute } from '@/modules/auth/routes/ProtectedRoute'

const mockUseAuth = vi.fn()

vi.mock('@/modules/auth/hooks/useAuth', () => ({
    useAuth: () => mockUseAuth(),
}))

vi.mock('@/components/shared/SpinnerFullPage', () => ({
    SpinnerFullPage: () => (
        <div data-testid="spinner-full-page">Cargando...</div>
    ),
}))

const renderProtectedRoutes = (initialPath = '/dashboard') =>
    render(
        <MemoryRouter initialEntries={[initialPath]}>
            <Routes>
                <Route path="/auth/login" element={<div>Login Page</div>} />
                <Route element={<ProtectedRoute />}>
                    <Route
                        path="/dashboard"
                        element={<div>Dashboard Content</div>}
                    />
                </Route>
            </Routes>
        </MemoryRouter>
    )

describe('ProtectedRoute', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows SpinnerFullPage while checking authentication', () => {
        mockUseAuth.mockReturnValue({
            data: undefined,
            isLoading: true,
            isError: false,
        })

        renderProtectedRoutes()

        expect(screen.getByTestId('spinner-full-page')).toBeInTheDocument()
    })

    it('redirects to /auth/login when unauthenticated or error', () => {
        mockUseAuth.mockReturnValue({
            data: undefined,
            isLoading: false,
            isError: true,
        })

        renderProtectedRoutes()

        expect(screen.getByText('Login Page')).toBeInTheDocument()
        expect(screen.queryByText('Dashboard Content')).not.toBeInTheDocument()
    })

    it('renders nested route when user is authenticated', () => {
        mockUseAuth.mockReturnValue({
            data: { accessToken: 'token', user: { id: 'u1' } },
            isLoading: false,
            isError: false,
        })

        renderProtectedRoutes()

        expect(screen.getByText('Dashboard Content')).toBeInTheDocument()
    })
})
