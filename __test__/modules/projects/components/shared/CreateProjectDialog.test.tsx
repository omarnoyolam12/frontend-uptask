import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { createProjectAction } from '@/modules/projects/actions/create-project.action'
import { CreateProjectDialog } from '@/modules/projects/components/shared/CreateProjectDialog'

vi.mock('@/modules/projects/actions/create-project.action', () => ({
    createProjectAction: vi.fn(),
}))

vi.mock('@/modules/projects/actions/update-project.action', () => ({
    updateProjectAction: vi.fn(),
}))

vi.mock('sonner', () => ({
    toast: { success: vi.fn(), error: vi.fn() },
}))

const renderDialog = (onOpenChange = vi.fn()) => {
    const queryClient = new QueryClient({
        defaultOptions: { mutations: { retry: false } },
    })

    return {
        onOpenChange,
        ...render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter>
                    <CreateProjectDialog
                        open={true}
                        onOpenChange={onOpenChange}
                    />
                </MemoryRouter>
            </QueryClientProvider>
        ),
    }
}

describe('CreateProjectDialog (Integration)', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows validation errors when submitting empty required fields', async () => {
        const user = userEvent.setup()
        renderDialog()

        await user.click(
            screen.getByRole('button', { name: /crear proyecto/i })
        )

        expect(
            await screen.findByText('El nombre del proyecto es requerido')
        ).toBeInTheDocument()
        expect(screen.getByText('El cliente es requerido')).toBeInTheDocument()
        expect(createProjectAction).not.toHaveBeenCalled()
    })

    it('creates project and closes dialog on success', async () => {
        const user = userEvent.setup()
        const onOpenChange = vi.fn()
        vi.mocked(createProjectAction).mockResolvedValueOnce({
            success: true,
            message: 'Proyecto creado',
            data: {
                id: 'p1',
                name: 'Rediseño Web',
                client: 'Estudio Norte',
                managerId: 'u1',
                collaboratorIds: [],
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        renderDialog(onOpenChange)

        await user.type(
            screen.getByLabelText(/nombre del proyecto/i),
            'Rediseño Web'
        )
        await user.type(screen.getByLabelText(/cliente/i), 'Estudio Norte')
        await user.click(
            screen.getByRole('button', { name: /crear proyecto/i })
        )

        await waitFor(() => {
            expect(createProjectAction).toHaveBeenCalledWith(
                expect.objectContaining({
                    name: 'Rediseño Web',
                    client: 'Estudio Norte',
                })
            )
            expect(onOpenChange).toHaveBeenCalledWith(false)
        })
    })

    it('displays alert message when API fails to create project', async () => {
        const user = userEvent.setup()
        vi.mocked(createProjectAction).mockRejectedValueOnce(
            new ApiError('No se pudo crear el proyecto', 500)
        )

        renderDialog()

        await user.type(
            screen.getByLabelText(/nombre del proyecto/i),
            'Rediseño Web'
        )
        await user.type(screen.getByLabelText(/cliente/i), 'Estudio Norte')
        await user.click(
            screen.getByRole('button', { name: /crear proyecto/i })
        )

        const alert = await screen.findByRole('alert')
        expect(alert).toHaveTextContent('No se pudo crear el proyecto')
    })
})
