import { Check, ChevronDown, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
    TASK_STATUSES,
    TASK_STATUS_LABELS,
    type TaskStatus,
} from '@/interfaces/task-status.interface'
import { cn } from '@/lib/utils'
import { getErrorMessage } from '@/shared/utils/get-error-message'
import { useUpdateTaskStatus } from '../../hooks/useUpdateTaskStatus'
import { TASK_STATUS_STYLES } from '../../utils'

interface TaskStatusDropdownProps {
    projectId: string
    taskId: string
    status: TaskStatus
}

export const TaskStatusDropdown = ({
    projectId,
    taskId,
    status,
}: TaskStatusDropdownProps) => {
    const { mutate: updateStatus, isPending } = useUpdateTaskStatus()
    const currentStyle = TASK_STATUS_STYLES[status]

    const handleSelectStatus = (nextStatus: TaskStatus) => {
        if (nextStatus === status) return

        updateStatus(
            { projectId, taskId, status: nextStatus },
            {
                onSuccess: (response) => {
                    toast.success(response.message)
                },
                onError: (error) => {
                    toast.error(getErrorMessage(error))
                },
            }
        )
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                disabled={isPending}
                aria-label="Cambiar estado de la tarea"
                className={cn(
                    'inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-semibold shadow-xs transition-all cursor-pointer border border-transparent hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:opacity-60',
                    currentStyle.pill
                )}
            >
                {isPending ? (
                    <Loader2 className="size-3.5 animate-spin" />
                ) : (
                    <span
                        className={cn(
                            'w-2 h-2 rounded-full',
                            currentStyle.dot
                        )}
                    />
                )}
                <span>{TASK_STATUS_LABELS[status]}</span>
                <ChevronDown className="size-4 opacity-80" />
            </DropdownMenuTrigger>

            <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-56 rounded-2xl border border-border bg-popover p-2 shadow-popover"
            >
                <DropdownMenuGroup>
                    <DropdownMenuLabel className="px-3 py-1.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                        Cambiar estado
                    </DropdownMenuLabel>
                    {TASK_STATUSES.map((itemStatus) => {
                        const itemStyle = TASK_STATUS_STYLES[itemStatus]
                        const isSelected = itemStatus === status

                        return (
                            <DropdownMenuItem
                                key={itemStatus}
                                onClick={() => handleSelectStatus(itemStatus)}
                                className={cn(
                                    'flex items-center justify-between px-3 py-2 rounded-xl text-[13px] cursor-pointer',
                                    isSelected
                                        ? cn(itemStyle.pill, 'font-semibold')
                                        : 'font-medium text-foreground/80'
                                )}
                            >
                                <span className="flex items-center gap-2">
                                    <span
                                        className={cn(
                                            'w-2.5 h-2.5 rounded-full',
                                            itemStyle.dot
                                        )}
                                    />
                                    <span>{TASK_STATUS_LABELS[itemStatus]}</span>
                                </span>
                                {isSelected && <Check className="size-4" />}
                            </DropdownMenuItem>
                        )
                    })}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
