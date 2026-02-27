import { axiosInstance } from "@/lib/axiosInstance"

export const getCategories = (  locale: string,) => {
  const finalLocale = locale || "en";
  return axiosInstance.get(`/api/genres/${finalLocale}`)
}