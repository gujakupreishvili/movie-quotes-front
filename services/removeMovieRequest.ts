import { axiosInstance } from "@/lib/axiosInstance";

export const removeMovieRequest = (id: number) => {
  return axiosInstance.delete(`/api/movie/${id}`);
};
