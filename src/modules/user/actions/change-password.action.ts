import { apiUpTask } from '@/api/uptask.api'
import type { ApiResponse } from '@/shared/interfaces/api-response.interface'
import type { ChangePasswordFormData } from '../schemas/change-password.schema'

export type ChangePasswordPayload = Omit<
    ChangePasswordFormData,
    'confirmPassword'
>

export const changePasswordAction = async (
    payload: ChangePasswordPayload
): Promise<ApiResponse<void>> => {
    const { data } = await apiUpTask.put<ApiResponse<void>>(
        '/users/me/password',
        payload
    )
    return data
}
