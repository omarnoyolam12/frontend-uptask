import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { User } from '@/modules/user/interfaces/user.interface'
import type { ResendConfirmationFormData } from '../schemas/resend-confirmation.schema'

export const resendConfirmationAction = async (
    formData: ResendConfirmationFormData
): Promise<ApiResponse<User>> => {
    const { data } = await apiUpTask.post<ApiResponse<User>>(
        '/auth/resend-confirmation',
        formData
    )
    return data
}
