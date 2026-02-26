import { axiosInstance } from "@/lib/axiosInstance";
import { TSUpdateUserSchema } from "@/types/UserType.ts/type";

export const updateUserInfo = (locale: string, data: TSUpdateUserSchema) => {
  const finalLocale = locale || "en";
  return axiosInstance.put(`/api/update/${finalLocale}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
