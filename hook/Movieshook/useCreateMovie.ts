import { ErrorType } from "@/types";
import { MoviesProps, TSMovieSchema } from "@/components/Form/MovieForm/type";
import { createMoviesRequest } from "@/services/createMovieRequest";
import { movieValidationSchema } from "@/utils/validation/movieValidationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { MOVIES_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";

import { useTranslation } from "next-i18next";
import { moviesTranslateType } from "@/types/MoviesTranslateType/moviesTranslateType";

export const useCreateMovie = ({onClose}: MoviesProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t } = useTranslation("movies");
  const typedT = t as (key: keyof moviesTranslateType) => string;
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSMovieSchema>({
    resolver: zodResolver(movieValidationSchema),
  });

  const movieMutation = useMutation({
    mutationFn: (data: TSMovieSchema) =>
      createMoviesRequest(router.locale ?? "en", data),

    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({ queryKey: [MOVIES_SHOW_QUERY_KEY] });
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
    typedT
  };
};
