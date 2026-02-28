import { axiosInstance } from "@/lib/axiosInstance";
import { TSUpdateUserSchema } from "@/types/UserType.ts/type";


export const updateUserInfo = (locale: string, data: TSUpdateUserSchema) => {
  const finalLocale = locale || "en";
  const formData = new FormData();

  if (data.name) formData.append("name", data.name);
  if (data.email) formData.append("email", data.email);
  if (data.password) formData.append("password", data.password);
  if (data.password_confirmation) formData.append("password_confirmation", data.password_confirmation);
  if (data.avatar instanceof FileList && data.avatar.length > 0) formData.append("avatar", data.avatar[0]);

  return axiosInstance.put(`/api/update/${finalLocale}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
