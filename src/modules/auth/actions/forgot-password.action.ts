import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { ForgotPasswordFormData } from '../schemas/forgot-password.schema'

export const forgotPasswordAction = async (
    formData: ForgotPasswordFormData
): Promise<ApiResponse<void>> => {
    const { data } = await apiUpTask.post<ApiResponse<void>>(
        '/auth/forgot-password',
        formData
    )
    return data
}
