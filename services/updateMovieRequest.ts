import { axiosInstance } from "@/lib/axiosInstance"

export const updateMovieRequest = (id: number, locale: string) => {
  const finalLocale = locale || "en";
  return axiosInstance.put(`/api/movie/${id}/${finalLocale}`);
}