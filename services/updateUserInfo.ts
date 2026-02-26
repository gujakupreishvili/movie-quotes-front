import { axiosInstance } from "@/lib/axiosInstance"

export const updateUserInfo = () => {
  return axiosInstance.put("/api/update")
}