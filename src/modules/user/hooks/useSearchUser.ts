import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

import { ApiError } from '@/api/api-error'
import { getErrorMessage } from '@/shared/utils/get-error-message'

import { searchUserAction } from '../actions/search-user.action'
import { userKeys } from '../query-keys/user.keys'
import {
    type SearchUserFormData,
    SearchUserSchema,
} from '../schemas/search-user.schema'

export const useSearchUser = () => {
    const [searchQuery, setSearchQuery] = useState('')

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<SearchUserFormData>({
        resolver: zodResolver(SearchUserSchema),
        defaultValues: { q: '' },
    })

    const searchUserQuery = useQuery({
        queryKey: userKeys.search(searchQuery),
        queryFn: () => searchUserAction(searchQuery),
        enabled: Boolean(searchQuery),
        retry: (failureCount, error) => {
            if (error instanceof ApiError && error.status === 404) {
                return false
            }
            return failureCount < 1
        },
    })

    const onSubmit = handleSubmit(({ q }) => {
        setSearchQuery(q.trim())
    })

    const resetSearch = () => {
        setSearchQuery('')
        reset()
    }

    const isNotFound =
        searchUserQuery.isError &&
        searchUserQuery.error instanceof ApiError &&
        searchUserQuery.error.status === 404

    const searchErrorMessage =
        searchUserQuery.isError && !isNotFound
            ? getErrorMessage(searchUserQuery.error)
            : null

    return {
        register,
        errors,
        onSubmit,
        resetSearch,
        searchQuery,
        user: searchUserQuery.data?.data ?? null,
        isSearching: searchUserQuery.isFetching,
        isNotFound,
        searchErrorMessage,
    }
}
