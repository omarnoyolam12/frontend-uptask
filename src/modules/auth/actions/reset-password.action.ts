import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { ResetPasswordFormData } from '../schemas/reset-password.schema'

export type ResetPasswordPayload = Omit<
    ResetPasswordFormData,
    'confirmNewPassword'
> & {
    email: string
}

export const resetPasswordAction = async (
    payload: ResetPasswordPayload
): Promise<ApiResponse<void>> => {
    const { data } = await apiUpTask.post<ApiResponse<void>>(
        '/auth/reset-password',
        payload
    )
    return data
}
