import { create, type StateCreator } from 'zustand'
import { queryClient } from '@/lib/query-client'

import type { User } from '@/modules/user/interfaces/user.interface'
import type { Login } from '../interfaces/login.response'

export interface AuthState {
    accessToken: string | null
    user: User | null

    login: (data: Login) => void
    logout: () => void
    setUser: (user: User | null) => void
    setAccessToken: (accessToken: string | null) => void
}

const authStore: StateCreator<AuthState> = (set) => ({
    accessToken: null,
    user: null,

    login: ({ user, accessToken }) =>
        set({
            user,
            accessToken,
        }),

    logout: () => {
        set({
            accessToken: null,
            user: null,
        })
        queryClient.clear()
    },

    setUser: (user) => set({ user }),

    setAccessToken: (accessToken) => set({ accessToken }),
})

export const useAuthStore = create<AuthState>()(authStore)
