import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { Login } from '../interfaces/login.response'
import type { LoginFormData } from '../schemas/login.schema'

export const loginAction = async (
    formData: LoginFormData
): Promise<ApiResponse<Login>> => {
    const { data } = await apiUpTask.post<ApiResponse<Login>>(
        '/auth/login',
        formData
    )
    return data
}
