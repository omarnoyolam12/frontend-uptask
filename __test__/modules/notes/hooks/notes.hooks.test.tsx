import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { toast } from 'sonner'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { createNoteAction } from '@/modules/notes/actions/create-note.action'
import { deleteNoteAction } from '@/modules/notes/actions/delete-note.action'
import { getNotesAction } from '@/modules/notes/actions/get-notes.action'
import { updateNoteAction } from '@/modules/notes/actions/update-note.action'
import {
    useCreateNote,
    useDeleteNote,
    useNotes,
    useUpdateNote,
} from '@/modules/notes/hooks'
import { noteKeys } from '@/modules/notes/query-keys/note.keys'

vi.mock('@/modules/notes/actions/get-notes.action', () => ({
    getNotesAction: vi.fn(),
}))

vi.mock('@/modules/notes/actions/create-note.action', () => ({
    createNoteAction: vi.fn(),
}))

vi.mock('@/modules/notes/actions/update-note.action', () => ({
    updateNoteAction: vi.fn(),
}))

vi.mock('@/modules/notes/actions/delete-note.action', () => ({
    deleteNoteAction: vi.fn(),
}))

vi.mock('sonner', () => ({
    toast: { success: vi.fn(), error: vi.fn() },
}))

const createWrapper = () => {
    const queryClient = new QueryClient({
        defaultOptions: {
            queries: { retry: false },
            mutations: { retry: false },
        },
    })
    const invalidateSpy = vi.spyOn(queryClient, 'invalidateQueries')

    const wrapper = ({ children }: { children: ReactNode }) => (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )

    return { wrapper, invalidateSpy }
}

const mockNote = {
    id: 'n1',
    content: 'Nota de prueba',
    taskId: 't1',
    projectId: 'p1',
    author: {
        id: 'u1',
        name: 'Camila Vega',
        username: 'camilavega',
    },
    createdAt: new Date('2026-12-09T10:00:00Z'),
    updatedAt: new Date('2026-12-09T10:00:00Z'),
}

describe('notes hooks', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('useNotes does not fetch when projectId or taskId is missing', () => {
        const { wrapper } = createWrapper()

        const { result } = renderHook(() => useNotes('p1', undefined), {
            wrapper,
        })

        expect(result.current.fetchStatus).toBe('idle')
        expect(getNotesAction).not.toHaveBeenCalled()
    })

    it('useNotes fetches notes when projectId and taskId are provided', async () => {
        const { wrapper } = createWrapper()
        vi.mocked(getNotesAction).mockResolvedValueOnce({
            success: true,
            message: 'OK',
            data: [mockNote],
        })

        const { result } = renderHook(() => useNotes('p1', 't1'), { wrapper })

        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(getNotesAction).toHaveBeenCalledWith('p1', 't1')
        expect(result.current.data).toEqual([mockNote])
    })

    it('useCreateNote invalidates notes query and shows success toast', async () => {
        const { wrapper, invalidateSpy } = createWrapper()
        vi.mocked(createNoteAction).mockResolvedValueOnce({
            success: true,
            message: 'Nota creada',
            data: mockNote,
        })

        const { result } = renderHook(() => useCreateNote(), { wrapper })
        result.current.mutate({
            projectId: 'p1',
            taskId: 't1',
            formData: { content: 'Nueva nota' },
        })

        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(invalidateSpy).toHaveBeenCalledWith({
            queryKey: noteKeys.all('p1', 't1'),
            exact: true,
        })
        expect(toast.success).toHaveBeenCalledWith('Nota creada')
    })

    it('useUpdateNote invalidates notes query and shows success toast', async () => {
        const { wrapper, invalidateSpy } = createWrapper()
        vi.mocked(updateNoteAction).mockResolvedValueOnce({
            success: true,
            message: 'Nota actualizada',
            data: mockNote,
        })

        const { result } = renderHook(() => useUpdateNote(), { wrapper })
        result.current.mutate({
            projectId: 'p1',
            taskId: 't1',
            noteId: 'n1',
            formData: { content: 'Actualizada' },
        })

        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(invalidateSpy).toHaveBeenCalledWith({
            queryKey: noteKeys.all('p1', 't1'),
            exact: true,
        })
        expect(toast.success).toHaveBeenCalledWith('Nota actualizada')
    })

    it('useDeleteNote invalidates notes query and shows error toast on failure', async () => {
        const { wrapper, invalidateSpy } = createWrapper()
        vi.mocked(deleteNoteAction).mockResolvedValueOnce({
            success: true,
            message: 'Nota eliminada',
            data: mockNote,
        })

        const { result } = renderHook(() => useDeleteNote(), { wrapper })
        result.current.mutate({
            projectId: 'p1',
            taskId: 't1',
            noteId: 'n1',
        })

        await waitFor(() => expect(result.current.isSuccess).toBe(true))
        expect(invalidateSpy).toHaveBeenCalledWith({
            queryKey: noteKeys.all('p1', 't1'),
            exact: true,
        })
        expect(toast.success).toHaveBeenCalledWith('Nota eliminada')

        vi.mocked(deleteNoteAction).mockRejectedValueOnce(
            new ApiError('No autorizado', 403)
        )
        result.current.mutate({
            projectId: 'p1',
            taskId: 't1',
            noteId: 'n1',
        })

        await waitFor(() =>
            expect(toast.error).toHaveBeenCalledWith('No autorizado')
        )
    })
})
