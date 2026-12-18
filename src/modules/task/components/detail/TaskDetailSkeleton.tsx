import { Skeleton } from '@/components/ui/skeleton'

export const TaskDetailSkeleton = () => {
    return (
        <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2.5">
                    <Skeleton className="h-4 w-80 max-w-full" />
                    <Skeleton className="h-6 w-56 rounded-full" />
                </div>
                <Skeleton className="h-10 w-40 rounded-xl" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 rounded-2xl border border-border/80 bg-card p-6 sm:p-7 space-y-6">
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-border/60">
                        <Skeleton className="h-5 w-36 rounded-full" />
                        <Skeleton className="h-8 w-36 rounded-full" />
                    </div>

                    <Skeleton className="h-8 w-2/3" />

                    <div className="space-y-2.5">
                        <Skeleton className="h-5 w-44" />
                        <Skeleton className="h-28 w-full rounded-xl" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Skeleton className="h-16 w-full rounded-xl" />
                        <Skeleton className="h-16 w-full rounded-xl" />
                    </div>
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-border/80 bg-card p-6 space-y-4">
                    <Skeleton className="h-6 w-44" />
                    <Skeleton className="h-24 w-full rounded-xl" />
                    <Skeleton className="h-20 w-full rounded-xl" />
                </div>
            </div>
        </div>
    )
}
