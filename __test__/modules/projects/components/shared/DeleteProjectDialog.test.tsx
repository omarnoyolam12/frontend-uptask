import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { deleteProjectAction } from '@/modules/projects/actions/delete-project.action'
import { DeleteProjectDialog } from '@/modules/projects/components/shared/DeleteProjectDialog'

vi.mock('@/modules/projects/actions/delete-project.action', () => ({
    deleteProjectAction: vi.fn(),
}))

vi.mock('sonner', () => ({
    toast: { success: vi.fn(), error: vi.fn() },
}))

const renderDeleteDialog = (onOpenChange = vi.fn()) => {
    const queryClient = new QueryClient({
        defaultOptions: { mutations: { retry: false } },
    })

    return {
        onOpenChange,
        ...render(
            <QueryClientProvider client={queryClient}>
                <MemoryRouter>
                    <DeleteProjectDialog
                        open={true}
                        onOpenChange={onOpenChange}
                        projectId="proj-1"
                    />
                </MemoryRouter>
            </QueryClientProvider>
        ),
    }
}

describe('DeleteProjectDialog (Integration)', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows validation error when password is empty', async () => {
        const user = userEvent.setup()
        renderDeleteDialog()

        await user.click(
            screen.getByRole('button', { name: /eliminar proyecto/i })
        )

        expect(
            await screen.findByText('La contraseña es requerida')
        ).toBeInTheDocument()
        expect(deleteProjectAction).not.toHaveBeenCalled()
    })

    it('shows error alert when manager password is wrong (403)', async () => {
        const user = userEvent.setup()
        vi.mocked(deleteProjectAction).mockRejectedValueOnce(
            new ApiError('Contraseña incorrecta', 403)
        )

        renderDeleteDialog()

        await user.type(
            screen.getByLabelText(/contraseña del manager/i),
            'wrong-pass'
        )
        await user.click(
            screen.getByRole('button', { name: /eliminar proyecto/i })
        )

        const alert = await screen.findByRole('alert')
        expect(alert).toHaveTextContent('Contraseña incorrecta')
    })

    it('deletes project and closes dialog on valid password', async () => {
        const user = userEvent.setup()
        const onOpenChange = vi.fn()
        vi.mocked(deleteProjectAction).mockResolvedValueOnce({
            success: true,
            message: 'Proyecto eliminado',
            data: {
                id: 'proj-1',
                name: 'UpTask',
                client: 'Acme',
                managerId: 'u1',
                collaboratorIds: [],
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        renderDeleteDialog(onOpenChange)

        await user.type(
            screen.getByLabelText(/contraseña del manager/i),
            'ManagerPass123'
        )
        await user.click(
            screen.getByRole('button', { name: /eliminar proyecto/i })
        )

        await waitFor(() => {
            expect(deleteProjectAction).toHaveBeenCalledWith('proj-1', {
                password: 'ManagerPass123',
            })
            expect(onOpenChange).toHaveBeenCalledWith(false)
        })
    })
})
