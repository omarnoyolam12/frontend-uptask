import { useMemo } from 'react'

import { calculateTaskProgress } from '../../utils'
import type { Task } from '../../interfaces/task.interface'

interface TaskProgressProps {
    tasks: Task[]
}

export const TaskProgress = ({ tasks }: TaskProgressProps) => {
    const { completed, total, percentage } = useMemo(
        () => calculateTaskProgress(tasks),
        [tasks]
    )

    return (
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-secondary text-[13px] font-medium text-muted-foreground border border-border/70">
            <svg
                className="w-4 h-4 text-primary shrink-0"
                viewBox="0 0 36 36"
                aria-hidden="true"
            >
                <path
                    className="text-border"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                />
                <path
                    className="text-primary transition-all duration-300"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="currentColor"
                    strokeDasharray={`${percentage}, 100`}
                    strokeLinecap="round"
                    strokeWidth="4"
                />
            </svg>
            <span>
                <strong className="text-foreground font-semibold">
                    {completed}/{total}
                </strong>{' '}
                tareas completadas
            </span>
            <span className="text-primary font-bold">({percentage}%)</span>
        </div>
    )
}
