import { TSforgotPasswordSchema } from "@/components/Form/ForgotPasswordForm/type";
import { axiosInstance } from "@/lib/axiosInstance";

import type { AxiosResponse } from "axios";

export const forgotPasswordRequest = (data: TSforgotPasswordSchema): Promise<AxiosResponse> => {
  return axiosInstance.post("/api/forgot-password", data);
};
