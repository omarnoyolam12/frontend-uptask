import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { useAuthStore } from '@/modules/auth/store/auth.store'
import { createNoteAction } from '@/modules/notes/actions/create-note.action'
import { getNotesAction } from '@/modules/notes/actions/get-notes.action'
import { NotesPanel } from '@/modules/notes/components/NotesPanel'
import type { Note } from '@/modules/notes/interfaces/note.interface'

vi.mock('@/modules/notes/actions/get-notes.action', () => ({
    getNotesAction: vi.fn(),
}))

vi.mock('@/modules/notes/actions/create-note.action', () => ({
    createNoteAction: vi.fn(),
}))

vi.mock('sonner', () => ({
    toast: { success: vi.fn(), error: vi.fn() },
}))

const renderPanel = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <NotesPanel projectId="p1" taskId="t1" />
        </QueryClientProvider>
    )
}

const makeNote = (overrides: Partial<Note>): Note => ({
    id: 'n1',
    content: 'Nota',
    taskId: 't1',
    projectId: 'p1',
    author: {
        id: 'u1',
        name: 'Camila Vega',
        username: 'camilavega',
    },
    createdAt: new Date('2026-12-09T10:00:00Z'),
    updatedAt: new Date('2026-12-09T10:00:00Z'),
    ...overrides,
})

describe('NotesPanel (Integration)', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        useAuthStore.setState({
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

    it('renders notes in chronological order and displays note count', async () => {
        const newerNote = makeNote({
            id: 'n2',
            content: 'Segunda nota',
            createdAt: new Date('2026-12-09T12:00:00Z'),
        })
        const olderNote = makeNote({
            id: 'n1',
            content: 'Primera nota',
            createdAt: new Date('2026-12-09T09:00:00Z'),
        })

        vi.mocked(getNotesAction).mockResolvedValueOnce({
            success: true,
            message: 'OK',
            data: [newerNote, olderNote],
        })

        renderPanel()

        expect(await screen.findByText('Primera nota')).toBeInTheDocument()
        expect(screen.getByText('Segunda nota')).toBeInTheDocument()
        expect(screen.getByText('2 notas')).toBeInTheDocument()

        const articles = screen.getAllByRole('article')
        expect(articles[0]).toHaveTextContent('Primera nota')
        expect(articles[1]).toHaveTextContent('Segunda nota')
    })

    it('renders empty state when there are no notes', async () => {
        vi.mocked(getNotesAction).mockResolvedValueOnce({
            success: true,
            message: 'OK',
            data: [],
        })

        renderPanel()

        expect(
            await screen.findByText('Aún no hay notas en esta tarea.')
        ).toBeInTheDocument()
        expect(screen.getByText('0 notas')).toBeInTheDocument()
    })

    it('shows 404 error and hides composer when collaborator was removed', async () => {
        vi.mocked(getNotesAction).mockRejectedValueOnce(
            new ApiError('No tienes acceso a esta tarea', 404)
        )

        renderPanel()

        expect(
            await screen.findByText('No se pudieron cargar las notas')
        ).toBeInTheDocument()
        expect(
            screen.getByText('No tienes acceso a esta tarea')
        ).toBeInTheDocument()
        expect(
            screen.queryByLabelText(/escribir una nota/i)
        ).not.toBeInTheDocument()
        expect(
            screen.queryByRole('button', { name: /reintentar/i })
        ).not.toBeInTheDocument()
    })

    it('shows retry button on non-404 error and refetches on click', async () => {
        const user = userEvent.setup()
        vi.mocked(getNotesAction)
            .mockRejectedValueOnce(new ApiError('Error de red', 500))
            .mockResolvedValueOnce({
                success: true,
                message: 'OK',
                data: [makeNote({ content: 'Nota recuperada' })],
            })

        renderPanel()

        expect(
            await screen.findByText('Error al cargar las notas')
        ).toBeInTheDocument()

        await user.click(screen.getByRole('button', { name: /reintentar/i }))

        expect(await screen.findByText('Nota recuperada')).toBeInTheDocument()
    })

    it('creates a note and updates the list without reloading', async () => {
        const user = userEvent.setup()
        const createdNote = makeNote({
            id: 'n2',
            content: 'Nota recién creada',
            createdAt: new Date('2026-12-09T14:00:00Z'),
        })

        vi.mocked(getNotesAction)
            .mockResolvedValueOnce({
                success: true,
                message: 'OK',
                data: [],
            })
            .mockResolvedValueOnce({
                success: true,
                message: 'OK',
                data: [createdNote],
            })

        vi.mocked(createNoteAction).mockResolvedValueOnce({
            success: true,
            message: 'Nota creada',
            data: createdNote,
        })

        renderPanel()

        expect(
            await screen.findByText('Aún no hay notas en esta tarea.')
        ).toBeInTheDocument()

        await user.type(
            screen.getByLabelText(/escribir una nota/i),
            'Nota recién creada'
        )
        await user.click(screen.getByRole('button', { name: /enviar/i }))

        await waitFor(() => {
            expect(screen.getByText('Nota recién creada')).toBeInTheDocument()
            expect(screen.getByText('1 nota')).toBeInTheDocument()
        })
    })
})
