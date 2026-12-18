import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { useAuthStore } from '@/modules/auth/store/auth.store'
import { refreshAccessToken } from './refresh-client'
import { ApiError } from './api-error'

export const apiUpTask = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
})

const EXCLUDED_AUTH_ROUTES = [
    '/auth/login',
    '/auth/refresh',
    '/auth/forgot-password',
    '/auth/reset-password',
]

const isExcludedAuthRoute = (url?: string) =>
    EXCLUDED_AUTH_ROUTES.some((route) => url?.startsWith(route))

// 1. Request: adjunta el access token desde memoria
apiUpTask.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken
    if (token && !isExcludedAuthRoute(config.url)) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

// 2. Response: renueva ante 401 y normaliza los errores
type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean }

apiUpTask.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<{ error: string }>) => {
        const original = error.config as RetryConfig | undefined
        const isExcluded = isExcludedAuthRoute(original?.url)

        if (
            error.response?.status === 401 &&
            original &&
            !original._retry &&
            !isExcluded
        ) {
            original._retry = true
            try {
                const token = await refreshAccessToken()
                original.headers.Authorization = `Bearer ${token}`
                return apiUpTask(original)
            } catch {
                useAuthStore.getState().logout()
            }
        }

        return Promise.reject(
            new ApiError(
                error.response?.data?.error ?? 'Error de conexión',
                error.response?.status ?? 0
            )
        )
    }
)
