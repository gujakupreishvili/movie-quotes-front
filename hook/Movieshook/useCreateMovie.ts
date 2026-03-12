import { ErrorType } from "@/types";
import { MoviesProps,  } from "@/components/Form/MovieForm/type";
import { createMoviesRequest } from "@/services/createMovieRequest";
import { createMovieSchema, TCreateMovieSchema, TSMovieSchema, updateMovieSchema } from "@/utils/validation/movieValidationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { GETMOVIEBYID_SHOW_QUERY_KEY, MOVIES_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { useTranslation } from "next-i18next";
import { MoviesTranslateType } from "@/types/MoviesTranslateType/type"
import { useEffect } from "react";
import { updateMovieRequest } from "@/services/updateMovieRequest";
import { z } from "zod";

export const useCreateMovie = ({onClose, defaultValues}: MoviesProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t } = useTranslation("movies");
  const typedT = t as (key: keyof MoviesTranslateType) => string;
  const schema = defaultValues
  ? updateMovieSchema(t)
  : createMovieSchema(t);

const {
  register,
  handleSubmit,
  formState: { errors, isDirty },
  reset,
} = useForm({
  resolver: zodResolver(schema),
});

  useEffect(() => {
    if (defaultValues) {
      reset({
        title: {
          en: defaultValues.title,
          ka: defaultValues.title_ka, 
        },
        director: {
          en: defaultValues.director,
          ka: defaultValues.director_ka,
        },
        description: {
          en: defaultValues.description,
          ka: defaultValues.description_ka,
        },
        release_year: defaultValues.release_year,
        genres: defaultValues.genres.map((g) => g.id),
        poster: undefined, 
      });
    }
  }, [defaultValues, reset]);

  const movieMutation = useMutation({
    mutationFn: (data: TSMovieSchema) => {
      if (defaultValues) {
        const formData = new FormData();
        formData.append("title[en]", data.title.en);
        formData.append("title[ka]", data.title.ka);
        formData.append("director[en]", data.director.en);
        formData.append("director[ka]", data.director.ka);
        formData.append("description[en]", data.description.en);
        formData.append("description[ka]", data.description.ka);
        formData.append("release_year", String(data.release_year));
        data.genres.forEach((id) => formData.append("genres[]", String(id)));
        if (data.poster instanceof FileList && data.poster[0]) {
          formData.append("poster", data.poster[0]);
        }
        return updateMovieRequest(defaultValues.id, router.locale ?? "en", formData);
      }
      
      return createMoviesRequest(router.locale ?? "en", data as TCreateMovieSchema);
    },
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: [MOVIES_SHOW_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY] });
      onClose?.();
    },
    onError: (error: ErrorType) => {
      console.log(error?.response?.data);
    },
  });

  const onSubmit = (data: TSMovieSchema) => {
      movieMutation.mutate(data)
  };
  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    typedT,
    isDirty
  };
};
