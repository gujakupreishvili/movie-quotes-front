import { TSresetPasswordSchema } from "@/components/Form/ResetPasswordForm/type";
import { axiosInstance } from "@/lib/axiosInstance";
import type { AxiosResponse } from "axios";

export const resetPasswordRequest = (
  data: TSresetPasswordSchema
): Promise<AxiosResponse> => {
  return axiosInstance.post("/api/reset-password", {
    password: data.password,
    password_confirmation: data.confirmPassword,
    token: data.token,
    email: data.email,
  });
};
