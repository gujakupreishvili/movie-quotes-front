import { STORAGE_KEYS } from "@/config/storageKeys";
import { axiosInstance } from "@/lib/axiosInstance"

export const getNotificationRequest = (locale: string) => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  if (!token) return Promise.resolve(null);
  const finalLocale = locale || "en";
  return axiosInstance.get(`/api/notifications/${finalLocale}`)
}