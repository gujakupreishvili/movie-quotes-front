import { axiosInstance } from "@/lib/axiosInstance"

export const getNotificationRequest = (locale: string) => {
  const finalLocale = locale || "en";
  return axiosInstance.get(`/api/notifications/${finalLocale}`)
}