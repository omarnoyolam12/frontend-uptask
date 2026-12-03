import type { ReactNode } from 'react'

import {
    Avatar,
    AvatarFallback,
    AvatarGroup,
    AvatarGroupCount,
    AvatarImage,
} from '@/components/ui/avatar'
import { Skeleton } from '@/components/ui/skeleton'

import { useCollaborators } from '../../hooks/useCollaborators'
import { getInitials } from '../../utils/navigation.config'

interface CollaboratorAvatarGroupProps {
    projectId: string
    managerId: string
    maxVisible?: number
    emptyFallback?: ReactNode
}

export const CollaboratorAvatarGroup = ({
    projectId,
    managerId,
    maxVisible = 3,
    emptyFallback = null,
}: CollaboratorAvatarGroupProps) => {
    const { data: collaborators = [], isLoading } = useCollaborators(projectId)

    if (isLoading) {
        return (
            <div className="flex -space-x-2">
                {Array.from({ length: maxVisible }).map((_, index) => (
                    <Skeleton
                        key={index}
                        className="size-7 rounded-full ring-2 ring-background"
                    />
                ))}
            </div>
        )
    }

    const projectCollaborators = collaborators.filter(
        (member) => member.id !== managerId
    )

    if (projectCollaborators.length === 0) {
        return <>{emptyFallback}</>
    }

    const visibleAvatars = projectCollaborators.slice(0, maxVisible)
    const remainingCount = projectCollaborators.length - visibleAvatars.length

    return (
        <AvatarGroup>
            {visibleAvatars.map((member) => (
                <Avatar
                    key={member.id}
                    size="sm"
                    title={member.name}
                    className="size-7"
                >
                    <AvatarImage src={member.avatarUrl} alt={member.name} />
                    <AvatarFallback className="bg-secondary text-secondary-foreground text-[10px] font-semibold">
                        {getInitials(member.name)}
                    </AvatarFallback>
                </Avatar>
            ))}
            {remainingCount > 0 && (
                <AvatarGroupCount className="size-7 text-[11px] font-bold">
                    +{remainingCount}
                </AvatarGroupCount>
            )}
        </AvatarGroup>
    )
}
