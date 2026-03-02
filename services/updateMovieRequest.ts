import { axiosInstance } from "@/lib/axiosInstance"

export const updateMovieRequest = (id: number, locale: string, data: FormData) => {
  const finalLocale = locale || "en";
  return axiosInstance.put(`/api/movie/${id}/${finalLocale}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}