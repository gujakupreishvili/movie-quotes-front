import { TCreateMovieSchema } from "@/utils/validation/movieValidationSchema";
import { axiosInstance } from "@/lib/axiosInstance";
import { AxiosResponse } from "axios";

export const createMoviesRequest = (
  locale: string,
  data: TCreateMovieSchema
): Promise<AxiosResponse> => {
  const finalLocale = locale || "en";
  const formData = new FormData();
  formData.append("title[en]", data.title.en);
  formData.append("title[ka]", data.title.ka);
  formData.append("description[en]", data.description.en);
  formData.append("description[ka]", data.description.ka);
  formData.append("director[en]", data.director.en);
  formData.append("director[ka]", data.director.ka);
  formData.append("release_year", String(data.release_year));
  data.genres.forEach((id) => formData.append("genres[]", String(id)));
  formData.append("poster", data.poster[0]);
  return axiosInstance.post(`/api/movie/${finalLocale}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
