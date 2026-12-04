import {
    AxiosError,
    AxiosHeaders,
    type InternalAxiosRequestConfig,
} from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ApiError } from '@/api/api-error'
import { apiUpTask } from '@/api/uptask.api'
import { useAuthStore } from '@/modules/auth/store/auth.store'

const mockRefreshAccessToken = vi.fn()

vi.mock('@/api/refresh-client', () => ({
    refreshAccessToken: () => mockRefreshAccessToken(),
}))

type RequestFulfilled = (
    config: InternalAxiosRequestConfig
) => InternalAxiosRequestConfig

type ResponseRejected = (error: unknown) => Promise<unknown>

const getRequestInterceptor = (): RequestFulfilled => {
    const handlers = (
        apiUpTask.interceptors.request as unknown as {
            handlers: Array<{ fulfilled: RequestFulfilled }>
        }
    ).handlers
    return handlers[0].fulfilled
}

const getResponseErrorInterceptor = (): ResponseRejected => {
    const handlers = (
        apiUpTask.interceptors.response as unknown as {
            handlers: Array<{ rejected: ResponseRejected }>
        }
    ).handlers
    return handlers[0].rejected
}

describe('apiUpTask interceptors', () => {
    beforeEach(() => {
        vi.clearAllMocks()
        useAuthStore.setState({ accessToken: null, user: null })
    })

    it('attaches Authorization header when accessToken exists in store', () => {
        useAuthStore.getState().setAccessToken('jwt-token-123')
        const interceptor = getRequestInterceptor()

        const config = interceptor({
            headers: new AxiosHeaders(),
        } as InternalAxiosRequestConfig)

        expect(config.headers.Authorization).toBe('Bearer jwt-token-123')
    })

    it('does not attach Authorization header when accessToken is null', () => {
        const interceptor = getRequestInterceptor()

        const config = interceptor({
            headers: new AxiosHeaders(),
        } as InternalAxiosRequestConfig)

        expect(config.headers.Authorization).toBeUndefined()
    })

    it('normalizes API error responses into ApiError', async () => {
        const onRejected = getResponseErrorInterceptor()
        const axiosError = new AxiosError(
            'Request failed',
            'ERR_BAD_REQUEST',
            undefined,
            undefined,
            {
                status: 400,
                statusText: 'Bad Request',
                headers: {},
                config: { headers: new AxiosHeaders(), url: '/projects' },
                data: { error: 'Nombre duplicado' },
            }
        )

        await expect(onRejected(axiosError)).rejects.toMatchObject({
            name: 'ApiError',
            message: 'Nombre duplicado',
            status: 400,
        })
    })

    it('normalizes network errors (no response) into ApiError with status 0', async () => {
        const onRejected = getResponseErrorInterceptor()
        const networkError = new AxiosError('Network Error', 'ERR_NETWORK', {
            headers: new AxiosHeaders(),
            url: '/projects',
        })

        await expect(onRejected(networkError)).rejects.toEqual(
            new ApiError('Error de conexión', 0)
        )
    })

    it('does not attempt token refresh on excluded auth routes (/auth/login)', async () => {
        const onRejected = getResponseErrorInterceptor()
        const axiosError = new AxiosError(
            'Unauthorized',
            'ERR_BAD_REQUEST',
            undefined,
            undefined,
            {
                status: 401,
                statusText: 'Unauthorized',
                headers: {},
                config: { headers: new AxiosHeaders(), url: '/auth/login' },
                data: { error: 'Credenciales incorrectas' },
            }
        )

        await expect(onRejected(axiosError)).rejects.toMatchObject({
            message: 'Credenciales incorrectas',
            status: 401,
        })
        expect(mockRefreshAccessToken).not.toHaveBeenCalled()
    })

    it('logs out user and rejects with ApiError when 401 refresh fails', async () => {
        const logoutSpy = vi.fn()
        useAuthStore.setState({
            accessToken: 'expired-token',
            logout: logoutSpy,
        })
        mockRefreshAccessToken.mockRejectedValueOnce(
            new Error('Refresh failed')
        )

        const onRejected = getResponseErrorInterceptor()
        const requestConfig = { headers: new AxiosHeaders(), url: '/projects' }
        const axiosError = new AxiosError(
            'Unauthorized',
            'ERR_BAD_REQUEST',
            requestConfig,
            undefined,
            {
                status: 401,
                statusText: 'Unauthorized',
                headers: {},
                config: requestConfig,
                data: { error: 'Token expirado' },
            }
        )

        await expect(onRejected(axiosError)).rejects.toMatchObject({
            message: 'Token expirado',
            status: 401,
        })
        expect(mockRefreshAccessToken).toHaveBeenCalledTimes(1)
        expect(logoutSpy).toHaveBeenCalledTimes(1)
    })
})
