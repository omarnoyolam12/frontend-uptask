import { renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'

import { useAuthStore } from '@/modules/auth/store/auth.store'
import { useProjectRole } from '@/modules/projects/hooks/useProjectRole'
import type { Project } from '@/modules/projects/interfaces/project.interface'

const baseProject: Project = {
    id: 'p1',
    name: 'UpTask',
    client: 'Acme',
    managerId: 'manager-1',
    collaboratorIds: ['collab-1'],
    createdAt: new Date(),
    updatedAt: new Date(),
}

describe('useProjectRole', () => {
    beforeEach(() => {
        useAuthStore.setState({ accessToken: null, user: null })
    })

    it('returns false for both flags when user or project is missing', () => {
        const { result } = renderHook(() => useProjectRole(baseProject))
        expect(result.current).toEqual({ isManager: false, isMember: false })
    })

    it('identifies project manager as manager and member', () => {
        useAuthStore.setState({
            user: {
                id: 'manager-1',
                name: 'Manager',
                username: 'manager',
                email: 'm@uptask.app',
                confirmed: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        const { result } = renderHook(() => useProjectRole(baseProject))
        expect(result.current).toEqual({ isManager: true, isMember: true })
    })

    it('identifies collaborator as member but not manager', () => {
        useAuthStore.setState({
            user: {
                id: 'collab-1',
                name: 'Collab',
                username: 'collab',
                email: 'c@uptask.app',
                confirmed: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        const { result } = renderHook(() => useProjectRole(baseProject))
        expect(result.current).toEqual({ isManager: false, isMember: true })
    })

    it('returns false for non-member user', () => {
        useAuthStore.setState({
            user: {
                id: 'other-user',
                name: 'Other',
                username: 'other',
                email: 'o@uptask.app',
                confirmed: true,
                createdAt: new Date(),
                updatedAt: new Date(),
            },
        })

        const { result } = renderHook(() => useProjectRole(baseProject))
        expect(result.current).toEqual({ isManager: false, isMember: false })
    })
})
