import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { getProjectsAction } from '@/modules/projects/actions/get-projects.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        get: vi.fn(),
    },
}))

describe('getProjectsAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('fetches user projects from /projects', async () => {
        const mockResponse = {
            success: true,
            message: 'OK',
            data: [{ id: 'p1', name: 'UpTask', client: 'Acme' }],
        }
        vi.mocked(apiUpTask.get).mockResolvedValueOnce({ data: mockResponse })

        const result = await getProjectsAction()

        expect(apiUpTask.get).toHaveBeenCalledWith('/projects')
        expect(result).toEqual(mockResponse)
    })

    it('propagates ApiError when fetching projects fails (500)', async () => {
        vi.mocked(apiUpTask.get).mockRejectedValueOnce(
            new ApiError('Error interno del servidor', 500)
        )

        await expect(getProjectsAction()).rejects.toMatchObject({
            message: 'Error interno del servidor',
            status: 500,
        })
    })
})
