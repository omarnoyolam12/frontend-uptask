import { useQuery } from '@tanstack/react-query'

import { ApiError } from '@/api/api-error'
import { searchUserAction } from '../actions/search-user.action'
import { userKeys } from '../query-keys/user.keys'

export const useSearchUser = (q: string) => {
    const trimmedQuery = q.trim()

    return useQuery({
        queryKey: userKeys.search(trimmedQuery),
        queryFn: () => searchUserAction(trimmedQuery),
        enabled: Boolean(trimmedQuery),
        retry: (failureCount, error) => {
            if (error instanceof ApiError && error.status === 404) {
                return false
            }
            return failureCount < 1
        },
    })
}
