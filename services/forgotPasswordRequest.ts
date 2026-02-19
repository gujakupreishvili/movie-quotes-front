import { TSforgotPasswordSchema } from "@/components/Form/ForgotPasswordForm/type";
import { axiosInstance } from "@/lib/axiosInstance";

import type { AxiosResponse } from "axios";

export const forgotPasswordRequest = (
  data: TSforgotPasswordSchema,
  locale?: string
): Promise<AxiosResponse> => {
  const url =
    locale === "ka" ? "/api/forgot-password/ka" : "/api/forgot-password";
    console.log(url, "url")
  return axiosInstance.post(url, data);
};
