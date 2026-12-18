import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { createProjectAction } from '@/modules/projects/actions/create-project.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        post: vi.fn(),
    },
}))

describe('createProjectAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('posts project data to /projects', async () => {
        const payload = { name: 'Portal Web', client: 'Norte Studio' }
        const mockResponse = {
            success: true,
            message: 'Proyecto creado',
            data: { id: 'p1', ...payload },
        }
        vi.mocked(apiUpTask.post).mockResolvedValueOnce({ data: mockResponse })

        const result = await createProjectAction(payload)

        expect(apiUpTask.post).toHaveBeenCalledWith('/projects', payload)
        expect(result).toEqual(mockResponse)
    })

    it('propagates ApiError on validation/server error (400)', async () => {
        vi.mocked(apiUpTask.post).mockRejectedValueOnce(
            new ApiError('Datos del proyecto inválidos', 400)
        )

        await expect(
            createProjectAction({ name: 'Portal Web', client: 'Norte' })
        ).rejects.toMatchObject({
            message: 'Datos del proyecto inválidos',
            status: 400,
        })
    })
})
