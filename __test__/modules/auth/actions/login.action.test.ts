import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { loginAction } from '@/modules/auth/actions/login.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        post: vi.fn(),
    },
}))

describe('loginAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('posts credentials to /auth/login and returns response data', async () => {
        const mockResponse = {
            success: true,
            message: 'Login exitoso',
            data: {
                accessToken: 'token-abc',
                user: { id: 'u1', email: 'camila@uptask.app' },
            },
        }
        vi.mocked(apiUpTask.post).mockResolvedValueOnce({ data: mockResponse })

        const result = await loginAction({
            email: 'camila@uptask.app',
            password: 'Password123',
        })

        expect(apiUpTask.post).toHaveBeenCalledWith('/auth/login', {
            email: 'camila@uptask.app',
            password: 'Password123',
        })
        expect(result).toEqual(mockResponse)
    })

    it('propagates ApiError on invalid credentials (401)', async () => {
        vi.mocked(apiUpTask.post).mockRejectedValueOnce(
            new ApiError('Credenciales incorrectas', 401)
        )

        await expect(
            loginAction({ email: 'camila@uptask.app', password: 'wrong' })
        ).rejects.toThrow('Credenciales incorrectas')
    })
})
