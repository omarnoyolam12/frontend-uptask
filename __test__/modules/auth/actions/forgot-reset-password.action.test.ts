import { beforeEach, describe, expect, it, vi } from 'vitest'

import { apiUpTask } from '@/api/uptask.api'
import { forgotPasswordAction } from '@/modules/auth/actions/forgot-password.action'
import { resetPasswordAction } from '@/modules/auth/actions/reset-password.action'

vi.mock('@/api/uptask.api', () => ({
    apiUpTask: {
        post: vi.fn(),
    },
}))

describe('forgotPasswordAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('envía la solicitud POST a /auth/forgot-password y retorna la respuesta', async () => {
        const mockResponse = {
            data: { message: 'Código enviado', status: 'success' },
        }
        vi.mocked(apiUpTask.post).mockResolvedValueOnce(mockResponse)

        const result = await forgotPasswordAction({ email: 'user@uptask.es' })

        expect(apiUpTask.post).toHaveBeenCalledWith('/auth/forgot-password', {
            email: 'user@uptask.es',
        })
        expect(result).toEqual(mockResponse.data)
    })
})

describe('resetPasswordAction', () => {
    beforeEach(() => {
        vi.clearAllMocks()
    })

    it('envía la solicitud POST a /auth/reset-password y retorna la respuesta', async () => {
        const mockResponse = {
            data: { message: 'Contraseña actualizada', status: 'success' },
        }
        vi.mocked(apiUpTask.post).mockResolvedValueOnce(mockResponse)

        const payload = {
            email: 'user@uptask.es',
            code: '123456',
            newPassword: 'Password123',
        }
        const result = await resetPasswordAction(payload)

        expect(apiUpTask.post).toHaveBeenCalledWith(
            '/auth/reset-password',
            payload
        )
        expect(result).toEqual(mockResponse.data)
    })
})
