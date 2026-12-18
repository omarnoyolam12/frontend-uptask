import { useAuthStore } from '@/modules/auth/store/auth.store'
import type { Project } from '../interfaces/project.interface'

export const useProjectRole = (project?: Project | null) => {
    const user = useAuthStore((state) => state.user)

    if (!project || !user) {
        return {
            isManager: false,
            isMember: false,
        }
    }

    const isManager = project.managerId === user.id
    const isMember = isManager || project.collaboratorIds.includes(user.id)

    return {
        isManager,
        isMember,
    }
}
