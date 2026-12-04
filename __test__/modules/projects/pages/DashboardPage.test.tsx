import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { useAuthStore } from '@/modules/auth/store/auth.store'
import { getProjectsAction } from '@/modules/projects/actions/get-projects.action'
import { DashboardPage } from '@/modules/projects/pages/DashboardPage'

vi.mock('@/modules/projects/actions/get-projects.action', () => ({
    getProjectsAction: vi.fn(),
}))

const renderDashboard = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { retry: false } },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter>
                <DashboardPage />
            </MemoryRouter>
        </QueryClientProvider>
    )
}

describe('DashboardPage (Integration)', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        useAuthStore.setState({
            accessToken: 'token',
            user: {
                id: 'u1',
                name: 'Camila Vega',
                username: 'camilavega',
                email: 'camila@uptask.app',
                confirmed: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })
    })

    it('renders active projects returned by API', async () => {
        vi.mocked(getProjectsAction).mockResolvedValueOnce({
            success: true,
            message: 'OK',
            data: [
                {
                    id: 'p1',
                    name: 'Rediseño Web',
                    client: 'Estudio Norte',
                    description: 'Portal corporativo',
                    managerId: 'u1',
                    collaboratorIds: [],
                    createdAt: new Date('2026-01-01'),
                    updatedAt: new Date('2026-01-02'),
                },
            ],
        })

        renderDashboard()

        expect(await screen.findByText('Rediseño Web')).toBeInTheDocument()
        expect(screen.getByText('Estudio Norte')).toBeInTheDocument()
        expect(screen.getByText('1 activo')).toBeInTheDocument()
    })

    it('renders empty state when user has no projects', async () => {
        vi.mocked(getProjectsAction).mockResolvedValueOnce({
            success: true,
            message: 'OK',
            data: [],
        })

        renderDashboard()

        expect(
            await screen.findByText('No tienes proyectos activos')
        ).toBeInTheDocument()
    })

    it('renders error message when loading projects fails', async () => {
        vi.mocked(getProjectsAction).mockRejectedValueOnce(
            new ApiError('Error de red', 500)
        )

        renderDashboard()

        expect(
            await screen.findByText(/Ocurrió un error al cargar tus proyectos/i)
        ).toBeInTheDocument()
    })
})
