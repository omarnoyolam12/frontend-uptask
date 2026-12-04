import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { addCollaboratorAction } from '@/modules/projects/actions/add-collaborator.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        post: vi.fn(),
    },
}))

describe('addCollaboratorAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('posts userId to /projects/:id/collaborators', async () => {
        const mockResponse = {
            success: true,
            message: 'Colaborador agregado',
            data: {
                id: 'u2',
                name: 'Ana',
                username: 'ana',
                email: 'ana@uptask.app',
            },
        }
        vi.mocked(apiUpTask.post).mockResolvedValueOnce({ data: mockResponse })

        const result = await addCollaboratorAction('p1', 'u2')

        expect(apiUpTask.post).toHaveBeenCalledWith(
            '/projects/p1/collaborators',
            { userId: 'u2' }
        )
        expect(result).toEqual(mockResponse)
    })

    it('propagates ApiError when user is already a collaborator (409)', async () => {
        vi.mocked(apiUpTask.post).mockRejectedValueOnce(
            new ApiError('El usuario ya es colaborador', 409)
        )

        await expect(addCollaboratorAction('p1', 'u2')).rejects.toMatchObject({
            message: 'El usuario ya es colaborador',
            status: 409,
        })
    })
})
