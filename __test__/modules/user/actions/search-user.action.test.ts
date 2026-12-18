import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { searchUserAction } from '@/modules/user/actions/search-user.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        get: vi.fn(),
    },
}))

describe('searchUserAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('fetches user summary by query', async () => {
        const mockResponse = {
            success: true,
            message: 'Usuario encontrado',
            data: {
                id: 'u2',
                name: 'Ana López',
                username: 'analopez',
                email: 'ana@uptask.app',
            },
        }
        vi.mocked(apiUpTask.get).mockResolvedValueOnce({ data: mockResponse })

        const result = await searchUserAction('ana@uptask.app')

        expect(apiUpTask.get).toHaveBeenCalledWith(
            '/users/search/ana@uptask.app'
        )
        expect(result).toEqual(mockResponse)
    })

    it('propagates 404 ApiError when user is not found', async () => {
        vi.mocked(apiUpTask.get).mockRejectedValueOnce(
            new ApiError('Usuario no encontrado', 404)
        )

        await expect(
            searchUserAction('unknown@uptask.app')
        ).rejects.toMatchObject({
            message: 'Usuario no encontrado',
            status: 404,
        })
    })
})
