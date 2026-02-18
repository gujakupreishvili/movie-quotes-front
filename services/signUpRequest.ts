import { TSsignUpSchema } from "@/components/Form/SignUpForm/type";
import { axiosInstance } from "@/lib/axiosInstance";

import type { AxiosResponse } from "axios";

export const signUpRequest = (
  data: TSsignUpSchema,
  locale?: string
): Promise<AxiosResponse> => {
  const url = locale === "ka" ? "/api/register/ka" : "/api/register";
  return axiosInstance.post(url, data);
};
