import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { checkAuthAction } from '@/modules/auth/actions/check-auth.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        post: vi.fn(),
        get: vi.fn(),
    },
}))

describe('checkAuthAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('refreshes token and fetches current user profile', async () => {
        const mockUser = {
            id: 'u1',
            name: 'Camila',
            email: 'camila@uptask.app',
        }
        vi.mocked(apiUpTask.post).mockResolvedValueOnce({
            data: { data: { accessToken: 'fresh-token' } },
        })
        vi.mocked(apiUpTask.get).mockResolvedValueOnce({
            data: { data: mockUser },
        })

        const result = await checkAuthAction()

        expect(apiUpTask.post).toHaveBeenCalledWith('/auth/refresh')
        expect(apiUpTask.get).toHaveBeenCalledWith('/users/me', {
            headers: { Authorization: 'Bearer fresh-token' },
        })
        expect(result).toEqual({
            accessToken: 'fresh-token',
            user: mockUser,
        })
    })

    it('throws when refresh session fails (401)', async () => {
        vi.mocked(apiUpTask.post).mockRejectedValueOnce(
            new ApiError('Sesión expirada', 401)
        )

        await expect(checkAuthAction()).rejects.toThrow('Sesión expirada')
        expect(apiUpTask.get).not.toHaveBeenCalled()
    })
})
