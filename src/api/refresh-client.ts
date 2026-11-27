import axios from 'axios'
import { useAuthStore } from '@/modules/auth/store/auth.store'
import type { RefreshSession } from '@/modules/auth/interfaces/refresh.response'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'

const refreshClient = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
})

// Refresh serializado: una sola petición en vuelo
let refreshPromise: Promise<string> | null = null

export const refreshAccessToken = () => {
    refreshPromise ??= refreshClient
        .post<ApiResponse<RefreshSession>>('/auth/refresh')
        .then(({ data }) => {
            const token = data.data.accessToken
            useAuthStore.getState().setAccessToken(token)
            return token
        })
        .finally(() => {
            refreshPromise = null
        })

    return refreshPromise
}
