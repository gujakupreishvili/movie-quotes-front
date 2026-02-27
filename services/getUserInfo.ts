import { axiosInstance } from "@/lib/axiosInstance"

export const getUserInfo  = () => {
  return axiosInstance.get("/api/user")
}