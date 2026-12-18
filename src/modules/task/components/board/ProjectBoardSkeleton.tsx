import { Skeleton } from '@/components/ui/skeleton'
import { TASK_STATUSES } from '@/interfaces/task-status.interface'

export const ProjectBoardSkeleton = () => {
    return (
        <div className="space-y-6">
            <Skeleton className="h-4 w-64" />
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                <div className="space-y-3">
                    <Skeleton className="h-8 w-72" />
                    <Skeleton className="h-4 w-56" />
                    <Skeleton className="h-4 w-96 max-w-full" />
                </div>
                <div className="flex gap-2.5">
                    <Skeleton className="h-10 w-32 rounded-full" />
                    <Skeleton className="h-10 w-32 rounded-full" />
                    <Skeleton className="h-10 w-28 rounded-full" />
                </div>
            </div>
            <Skeleton className="h-16 w-full rounded-2xl" />
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
                {TASK_STATUSES.map((status) => (
                    <Skeleton
                        key={status}
                        className="h-72 w-full rounded-[18px]"
                    />
                ))}
            </div>
        </div>
    )
}
