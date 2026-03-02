import { axiosInstance } from "@/lib/axiosInstance"

export const updateMovieRequest = (id: number, locale: string, data: FormData) => {
  const finalLocale = locale || "en";
  return axiosInstance.put(`/api/movie/${id}/${finalLocale}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export const getMovieByIdBothLocales = async (id: number) => {
  const [en, ka] = await Promise.all([
    axiosInstance.get(`/api/movie/${id}/en`),
    axiosInstance.get(`/api/movie/${id}/ka`),
  ]);
  return {
    data: {
      movie: {
        ...en.data.movie,
        title_ka: ka.data.movie.title,
        director_ka: ka.data.movie.director,
        description_ka: ka.data.movie.description,
      }
    }
  };
};