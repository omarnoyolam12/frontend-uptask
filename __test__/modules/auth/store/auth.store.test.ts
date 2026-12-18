import { beforeEach, describe, expect, it, vi } from 'vitest'

import { queryClient } from '@/lib/query-client'
import { useAuthStore } from '@/modules/auth/store/auth.store'
import type { User } from '@/modules/user/interfaces/user.interface'

const mockUser: User = {
    id: 'user-1',
    name: 'Camila Vega',
    username: 'camilavega',
    email: 'camila@uptask.app',
    confirmed: true,
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
}

describe('useAuthStore', () => {
    beforeEach(() => {
        useAuthStore.setState({ accessToken: null, user: null })
        vi.restoreAllMocks()
    })

    it('starts with null accessToken and user', () => {
        const state = useAuthStore.getState()
        expect(state.accessToken).toBeNull()
        expect(state.user).toBeNull()
    })

    it('sets user and accessToken on login', () => {
        useAuthStore.getState().login({
            user: mockUser,
            accessToken: 'access-123',
        })

        const state = useAuthStore.getState()
        expect(state.user).toEqual(mockUser)
        expect(state.accessToken).toBe('access-123')
    })

    it('clears state and queryClient cache on logout', () => {
        const clearSpy = vi.spyOn(queryClient, 'clear')

        useAuthStore.getState().login({
            user: mockUser,
            accessToken: 'access-123',
        })
        useAuthStore.getState().logout()

        const state = useAuthStore.getState()
        expect(state.user).toBeNull()
        expect(state.accessToken).toBeNull()
        expect(clearSpy).toHaveBeenCalledTimes(1)
    })
})
