import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { User } from '@/modules/user/interfaces/user.interface'
import type { ConfirmAccountFormData } from '../schemas/confirm-account.schema'

export const confirmAccountAction = async (
    formData: ConfirmAccountFormData
): Promise<ApiResponse<User>> => {
    const { data } = await apiUpTask.post<ApiResponse<User>>(
        '/auth/confirm-account',
        formData
    )
    return data
}
