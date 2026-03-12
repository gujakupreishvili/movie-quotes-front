import { axiosInstance } from "@/lib/axiosInstance";

export const getNewsFeed = (locale: string , search: string) => {
  const params = search ? { 'filter[search]': search } : {};
  const finalLocale = locale || "en";
  return axiosInstance.get(`/api/quotes/${finalLocale}`, {params})
}