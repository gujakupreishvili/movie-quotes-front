import { axiosInstance } from "@/lib/axiosInstance"

export const logOutRequest = () => {
  return axiosInstance.post("/api/logout")
}