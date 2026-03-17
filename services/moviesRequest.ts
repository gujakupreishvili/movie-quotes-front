import { axiosInstance } from "@/lib/axiosInstance";

export const getMovies = (locale?: string, search: string = '') => {
  const params = search ? { 'filter[search]': search } : {};
  const finalLocale = locale || 'en';
  return Promise.all([
    axiosInstance.get(`/api/movie/en`, {params}),
    axiosInstance.get(`/api/movie/ka`, {params})
  ])
  
};