import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { deleteProjectAction } from '@/modules/projects/actions/delete-project.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        delete: vi.fn(),
    },
}))

describe('deleteProjectAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('sends DELETE request with password body', async () => {
        const mockResponse = {
            success: true,
            message: 'Proyecto eliminado',
            data: { id: 'p1' },
        }
        vi.mocked(apiUpTask.delete).mockResolvedValueOnce({
            data: mockResponse,
        })

        const result = await deleteProjectAction('p1', { password: 'secret' })

        expect(apiUpTask.delete).toHaveBeenCalledWith('/projects/p1', {
            data: { password: 'secret' },
        })
        expect(result).toEqual(mockResponse)
    })

    it('propagates ApiError when manager password is wrong (403)', async () => {
        vi.mocked(apiUpTask.delete).mockRejectedValueOnce(
            new ApiError('Contraseña incorrecta', 403)
        )

        await expect(
            deleteProjectAction('p1', { password: 'wrong' })
        ).rejects.toMatchObject({
            message: 'Contraseña incorrecta',
            status: 403,
        })
    })
})
