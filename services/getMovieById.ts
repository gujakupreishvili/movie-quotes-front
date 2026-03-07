import { axiosInstance } from "@/lib/axiosInstance";

export const getMovieById = (id: number, locale: string) => {
  const finalLocale = locale || "en";
  return axiosInstance.get(`/api/movie/${id}/${finalLocale}`);
};
