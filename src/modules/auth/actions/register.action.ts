import { apiUpTask } from '@/api/uptask.api'
import type { RegisterFormData } from '../schemas/register.schema'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { User } from '@/modules/user/interfaces/user.interface'

export const registerAction = async (
    formData: RegisterFormData
): Promise<ApiResponse<User>> => {
    const { data } = await apiUpTask.post<ApiResponse<User>>(
        '/auth/register',
        formData
    )
    return data
}
