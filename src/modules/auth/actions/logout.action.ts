import { apiUpTask } from "@/api/uptask.api";
import type { ApiResponse } from "@/shared/interfaces/api-response.interface";

export const logoutAction = async (): Promise<ApiResponse<void>> => {
    const { data } = await apiUpTask.post<ApiResponse<void>>('/auth/logout');
    return data;
};