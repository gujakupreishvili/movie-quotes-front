import { axiosInstance } from "@/lib/axiosInstance";

export const getMovies = (locale?: string) => {
  const finalLocale = locale || 'en';
  return axiosInstance.get(`/api/movie/${finalLocale}`);
};