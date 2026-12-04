import { AxiosError, AxiosHeaders } from 'axios'
import { describe, expect, it } from 'vitest'

import { ApiError } from '@/api/api-error'
import { getErrorMessage } from '@/shared/utils/get-error-message'

describe('getErrorMessage', () => {
    it('returns backend error message from AxiosError response', () => {
        const error = new AxiosError(
            'Bad Request',
            'ERR_BAD_REQUEST',
            undefined,
            undefined,
            {
                status: 400,
                statusText: 'Bad Request',
                headers: {},
                config: { headers: new AxiosHeaders() },
                data: { error: 'El correo ya está registrado' },
            }
        )

        expect(getErrorMessage(error)).toBe('El correo ya está registrado')
    })

    it('returns connection error message when AxiosError has no response', () => {
        const error = new AxiosError('Network Error', 'ERR_NETWORK')

        expect(getErrorMessage(error)).toBe(
            'No se pudo conectar con el servidor.'
        )
    })

    it('returns message from standard Error or ApiError', () => {
        expect(getErrorMessage(new ApiError('No autorizado', 401))).toBe(
            'No autorizado'
        )
        expect(getErrorMessage(new Error('Algo salió mal'))).toBe(
            'Algo salió mal'
        )
    })

    it('returns default fallback message for unknown or empty errors', () => {
        expect(getErrorMessage(null)).toBe(
            'Ocurrió un error inesperado. Intenta de nuevo.'
        )
        expect(getErrorMessage('string error')).toBe(
            'Ocurrió un error inesperado. Intenta de nuevo.'
        )
        expect(getErrorMessage(new Error(''))).toBe(
            'Ocurrió un error inesperado. Intenta de nuevo.'
        )
    })
})
