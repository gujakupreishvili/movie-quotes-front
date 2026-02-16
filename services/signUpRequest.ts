import { TSsignUpSchema } from "@/components/Form/SignUpForm/type";
import { axiosInstance } from "@/lib/axiosInstance";

import type { AxiosResponse } from "axios";

export const signUpRequest = (data: TSsignUpSchema): Promise<AxiosResponse> => {
  return axiosInstance.post("/api/register", data);
};
