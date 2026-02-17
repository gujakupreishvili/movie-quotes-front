import { TSLoginSchema } from "@/components/Form/LoginForm/type";
import { axiosInstance } from "@/lib/axiosInstance";
import { AxiosResponse } from "axios";

export const loginRequest = (data: TSLoginSchema): Promise<AxiosResponse> => {
  return axiosInstance.post("/api/login", data);
};
