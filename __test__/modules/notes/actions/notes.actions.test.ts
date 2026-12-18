import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { createNoteAction } from '@/modules/notes/actions/create-note.action'
import { deleteNoteAction } from '@/modules/notes/actions/delete-note.action'
import { getNotesAction } from '@/modules/notes/actions/get-notes.action'
import { updateNoteAction } from '@/modules/notes/actions/update-note.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        get: vi.fn(),
        post: vi.fn(),
        put: vi.fn(),
        delete: vi.fn(),
    },
}))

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

describe('notes actions', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('getNotesAction requests GET /projects/:projectId/tasks/:taskId/notes', async () => {
        const mockResponse = {
            success: true,
            message: 'Notas obtenidas',
            data: [mockNote],
        }
        vi.mocked(apiUpTask.get).mockResolvedValueOnce({ data: mockResponse })

        const result = await getNotesAction('p1', 't1')

        expect(apiUpTask.get).toHaveBeenCalledWith(
            '/projects/p1/tasks/t1/notes'
        )
        expect(result).toEqual(mockResponse)
    })

    it('createNoteAction posts to /projects/:projectId/tasks/:taskId/notes', async () => {
        const payload = { content: 'Nueva nota' }
        const mockResponse = {
            success: true,
            message: 'Nota creada',
            data: { ...mockNote, content: payload.content },
        }
        vi.mocked(apiUpTask.post).mockResolvedValueOnce({ data: mockResponse })

        const result = await createNoteAction('p1', 't1', payload)

        expect(apiUpTask.post).toHaveBeenCalledWith(
            '/projects/p1/tasks/t1/notes',
            payload
        )
        expect(result).toEqual(mockResponse)
    })

    it('updateNoteAction puts to /projects/:projectId/tasks/:taskId/notes/:noteId', async () => {
        const payload = { content: 'Nota editada' }
        const mockResponse = {
            success: true,
            message: 'Nota actualizada',
            data: { ...mockNote, content: payload.content },
        }
        vi.mocked(apiUpTask.put).mockResolvedValueOnce({ data: mockResponse })

        const result = await updateNoteAction('p1', 't1', 'n1', payload)

        expect(apiUpTask.put).toHaveBeenCalledWith(
            '/projects/p1/tasks/t1/notes/n1',
            payload
        )
        expect(result).toEqual(mockResponse)
    })

    it('deleteNoteAction deletes /projects/:projectId/tasks/:taskId/notes/:noteId', async () => {
        const mockResponse = {
            success: true,
            message: 'Nota eliminada',
            data: mockNote,
        }
        vi.mocked(apiUpTask.delete).mockResolvedValueOnce({
            data: mockResponse,
        })

        const result = await deleteNoteAction('p1', 't1', 'n1')

        expect(apiUpTask.delete).toHaveBeenCalledWith(
            '/projects/p1/tasks/t1/notes/n1'
        )
        expect(result).toEqual(mockResponse)
    })

    it('propagates ApiError (e.g. 404 for removed collaborator)', async () => {
        vi.mocked(apiUpTask.get).mockRejectedValueOnce(
            new ApiError('No tienes acceso a esta tarea', 404)
        )

        await expect(getNotesAction('p1', 't1')).rejects.toMatchObject({
            message: 'No tienes acceso a esta tarea',
            status: 404,
        })
    })
})
