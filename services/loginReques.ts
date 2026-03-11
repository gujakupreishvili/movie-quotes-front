import { TSLoginSchema } from "@/components/Form/LoginForm/type";
import { axiosInstance } from "@/lib/axiosInstance";
import { AxiosResponse } from "axios";

export const loginRequest = (locale: string,data: TSLoginSchema): Promise<AxiosResponse> => {
  const finalLocale = locale || "en";
  return axiosInstance.post(`/api/login/${finalLocale}`, data);
};
