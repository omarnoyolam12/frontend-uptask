import { describe, expect, it } from 'vitest'

import { ApiError } from '@/api/api-error'

describe('ApiError', () => {
    it('creates an Error instance with message, status and name', () => {
        const error = new ApiError('Credenciales inválidas', 401)

        expect(error).toBeInstanceOf(Error)
        expect(error).toBeInstanceOf(ApiError)
        expect(error.name).toBe('ApiError')
        expect(error.message).toBe('Credenciales inválidas')
        expect(error.status).toBe(401)
    })

    it('supports status 0 for network/connection errors', () => {
        const error = new ApiError('Error de conexión', 0)

        expect(error.status).toBe(0)
        expect(error.message).toBe('Error de conexión')
    })
})
