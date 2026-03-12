import { axiosInstance } from "@/lib/axiosInstance"

export const markNotification = () =>{
  return axiosInstance.post("/api/notifications/read-all")
}