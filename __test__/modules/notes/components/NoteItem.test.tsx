import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { useAuthStore } from '@/modules/auth/store/auth.store'
import { deleteNoteAction } from '@/modules/notes/actions/delete-note.action'
import { updateNoteAction } from '@/modules/notes/actions/update-note.action'
import { NoteItem } from '@/modules/notes/components/NoteItem'
import type { Note } from '@/modules/notes/interfaces/note.interface'

vi.mock('@/modules/notes/actions/update-note.action', () => ({
    updateNoteAction: vi.fn(),
}))

vi.mock('@/modules/notes/actions/delete-note.action', () => ({
    deleteNoteAction: vi.fn(),
}))

vi.mock('sonner', () => ({
    toast: { success: vi.fn(), error: vi.fn() },
}))

const baseNote: Note = {
    id: 'n1',
    content: 'Línea 1\n<script>alert(1)</script>',
    taskId: 't1',
    projectId: 'p1',
    author: {
        id: 'author-1',
        name: 'Marco Silva',
        username: 'marcosilva',
    },
    createdAt: new Date('2026-12-09T10:15:00Z'),
    updatedAt: new Date('2026-12-09T10:15:00Z'),
}

const renderNoteItem = (note: Note = baseNote) => {
    const queryClient = new QueryClient({
        defaultOptions: { mutations: { retry: false } },
    })

    return render(
        <QueryClientProvider client={queryClient}>
            <NoteItem note={note} projectId="p1" taskId="t1" />
        </QueryClientProvider>
    )
}

describe('NoteItem (Integration)', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        useAuthStore.setState({ accessToken: null, user: null })
    })

    it('renders author info and content as plain text preserving line breaks', () => {
        renderNoteItem()

        expect(screen.getByText('Marco Silva')).toBeInTheDocument()
        expect(screen.getByText('@marcosilva')).toBeInTheDocument()
        expect(screen.getByText('MS')).toBeInTheDocument()

        const contentEl = screen.getByText(/Línea 1/)
        expect(contentEl).toHaveClass('whitespace-pre-wrap')
        expect(contentEl.textContent).toContain('<script>alert(1)</script>')
        expect(document.querySelector('script')).toBeNull()
    })

    it('hides edit/delete menu when current user is not the author', () => {
        useAuthStore.setState({
            user: {
                id: 'other-user',
                name: 'Camila Vega',
                username: 'camilavega',
                email: 'camila@uptask.app',
                confirmed: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        renderNoteItem()

        expect(screen.queryByText('Tú')).not.toBeInTheDocument()
        expect(
            screen.queryByRole('button', { name: /opciones de la nota/i })
        ).not.toBeInTheDocument()
    })

    it('allows author to edit note inline and save', async () => {
        const user = userEvent.setup()
        useAuthStore.setState({
            user: {
                id: 'author-1',
                name: 'Marco Silva',
                username: 'marcosilva',
                email: 'marco@uptask.app',
                confirmed: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        vi.mocked(updateNoteAction).mockResolvedValueOnce({
            success: true,
            message: 'Nota actualizada',
            data: { ...baseNote, content: 'Contenido editado' },
        })

        renderNoteItem()

        expect(screen.getByText('Tú')).toBeInTheDocument()

        const trigger = screen.getByRole('button', {
            name: /opciones de la nota/i,
        })
        trigger.focus()
        await user.keyboard('{Enter}')
        await user.click(
            await screen.findByRole('menuitem', { name: /editar/i })
        )

        const editInput = screen.getByLabelText(/editar contenido de la nota/i)
        expect(editInput).toHaveValue(baseNote.content)

        await user.clear(editInput)
        await user.type(editInput, 'Contenido editado')
        await user.click(screen.getByRole('button', { name: /guardar/i }))

        await waitFor(() => {
            expect(updateNoteAction).toHaveBeenCalledWith('p1', 't1', 'n1', {
                content: 'Contenido editado',
            })
            expect(
                screen.queryByLabelText(/editar contenido de la nota/i)
            ).not.toBeInTheDocument()
        })
    })

    it('cancels inline editing without calling updateNoteAction', async () => {
        const user = userEvent.setup()
        useAuthStore.setState({
            user: {
                id: 'author-1',
                name: 'Marco Silva',
                username: 'marcosilva',
                email: 'marco@uptask.app',
                confirmed: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        renderNoteItem()

        const trigger = screen.getByRole('button', {
            name: /opciones de la nota/i,
        })
        trigger.focus()
        await user.keyboard('{Enter}')
        await user.click(
            await screen.findByRole('menuitem', { name: /editar/i })
        )

        const editInput = screen.getByLabelText(/editar contenido de la nota/i)
        await user.clear(editInput)
        await user.click(screen.getByRole('button', { name: /cancelar/i }))

        expect(
            screen.queryByLabelText(/editar contenido de la nota/i)
        ).not.toBeInTheDocument()
        expect(updateNoteAction).not.toHaveBeenCalled()
    })

    it('allows author to delete note from menu', async () => {
        const user = userEvent.setup()
        useAuthStore.setState({
            user: {
                id: 'author-1',
                name: 'Marco Silva',
                username: 'marcosilva',
                email: 'marco@uptask.app',
                confirmed: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        vi.mocked(deleteNoteAction).mockResolvedValueOnce({
            success: true,
            message: 'Nota eliminada',
            data: baseNote,
        })

        renderNoteItem()

        const trigger = screen.getByRole('button', {
            name: /opciones de la nota/i,
        })
        trigger.focus()
        await user.keyboard('{Enter}')
        await user.click(
            await screen.findByRole('menuitem', { name: /eliminar/i })
        )

        await waitFor(() => {
            expect(deleteNoteAction).toHaveBeenCalledWith('p1', 't1', 'n1')
        })
    })
})
