import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { registerAction } from '@/modules/auth/actions/register.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        post: vi.fn(),
    },
}))

const payload = {
    name: 'Camila Vega',
    username: 'camilavega',
    email: 'camila@uptask.app',
    password: 'Password123',
    confirmPassword: 'Password123',
}

describe('registerAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('posts registration payload to /auth/register', async () => {
        const mockResponse = {
            success: true,
            message: 'Cuenta creada',
            data: { id: 'u1', email: 'camila@uptask.app' },
        }
        vi.mocked(apiUpTask.post).mockResolvedValueOnce({ data: mockResponse })

        const result = await registerAction(payload)

        expect(apiUpTask.post).toHaveBeenCalledWith('/auth/register', payload)
        expect(result).toEqual(mockResponse)
    })

    it('propagates ApiError when email already exists (409)', async () => {
        vi.mocked(apiUpTask.post).mockRejectedValueOnce(
            new ApiError('El correo ya está registrado', 409)
        )

        await expect(registerAction(payload)).rejects.toMatchObject({
            message: 'El correo ya está registrado',
            status: 409,
        })
    })
})
