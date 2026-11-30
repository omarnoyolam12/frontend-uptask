import { useQuery } from '@tanstack/react-query'

import { checkAuthAction } from '../actions/check-auth.action'
import { useAuthStore } from '../store/auth.store'

export const useAuth = () => {
    const login = useAuthStore((state) => state.login)
    const setAccessToken = useAuthStore((state) => state.setAccessToken)
    const setUser = useAuthStore((state) => state.setUser)

    return useQuery({
        queryKey: ['auth', 'me'],
        queryFn: async () => {
            try {
                const data = await checkAuthAction()
                login(data)
                return data
            } catch (error) {
                setAccessToken(null)
                setUser(null)
                throw error
            }
        },
        retry: false,
        refetchOnWindowFocus: false,
        staleTime: Infinity,
    })
}
