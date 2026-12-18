import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { createNoteAction } from '@/modules/notes/actions/create-note.action'
import { NoteComposer } from '@/modules/notes/components/NoteComposer'

vi.mock('@/modules/notes/actions/create-note.action', () => ({
    createNoteAction: vi.fn(),
}))

vi.mock('sonner', () => ({
    toast: { success: vi.fn(), error: vi.fn() },
}))

const renderComposer = () => {
    const queryClient = new QueryClient({
        defaultOptions: { mutations: { retry: false } },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <NoteComposer projectId="p1" taskId="t1" />
        </QueryClientProvider>
    )
}

const mockNoteResponse = (content: string) => ({
    success: true,
    message: 'Nota creada',
    data: {
        id: 'n1',
        content,
        taskId: 't1',
        projectId: 'p1',
        author: {
            id: 'u1',
            name: 'Camila Vega',
            username: 'camilavega',
        },
        createdAt: new Date(),
        updatedAt: new Date(),
    },
})

describe('NoteComposer (Integration)', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('shows validation error when submitting empty or whitespace content', async () => {
        const user = userEvent.setup()
        renderComposer()

        await user.click(screen.getByRole('button', { name: /enviar/i }))

        expect(
            await screen.findByText(
                'El contenido de la nota no puede estar vacío'
            )
        ).toBeInTheDocument()
        expect(createNoteAction).not.toHaveBeenCalled()
    })

    it('submits trimmed note, resets textarea, and allows two consecutive messages', async () => {
        const user = userEvent.setup()
        vi.mocked(createNoteAction)
            .mockResolvedValueOnce(mockNoteResponse('Primer mensaje'))
            .mockResolvedValueOnce(mockNoteResponse('Segundo mensaje'))

        renderComposer()

        const textarea = screen.getByLabelText(/escribir una nota/i)

        await user.type(textarea, '  Primer mensaje  ')
        await user.click(screen.getByRole('button', { name: /enviar/i }))

        await waitFor(() => {
            expect(createNoteAction).toHaveBeenNthCalledWith(1, 'p1', 't1', {
                content: 'Primer mensaje',
            })
            expect(textarea).toHaveValue('')
        })

        await user.type(textarea, 'Segundo mensaje{Enter}')

        await waitFor(() => {
            expect(createNoteAction).toHaveBeenNthCalledWith(2, 'p1', 't1', {
                content: 'Segundo mensaje',
            })
            expect(textarea).toHaveValue('')
        })

        expect(
            screen.queryByText('El contenido de la nota no puede estar vacío')
        ).not.toBeInTheDocument()
    })

    it('inserts newline on Shift+Enter without submitting', async () => {
        const user = userEvent.setup()
        renderComposer()

        const textarea = screen.getByLabelText(/escribir una nota/i)
        await user.type(textarea, 'Línea 1{Shift>}{Enter}{/Shift}Línea 2')

        expect(textarea).toHaveValue('Línea 1\nLínea 2')
        expect(createNoteAction).not.toHaveBeenCalled()
    })
})
