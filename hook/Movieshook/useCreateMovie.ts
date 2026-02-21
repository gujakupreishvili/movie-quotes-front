import { ErrorType } from "@/types";
import { TSMovieSchema } from "@/components/Form/MovieForm/type";
import { createMoviesRequest } from "@/services/createMovieRequest";
import { movieValidationSchema } from "@/utils/validation/movieValidationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";

export const useCreateMovie = () => {
  const router = useRouter();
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
    },

    onError: (error: ErrorType) => {
      console.log(error?.response?.data);
    },
  });

  // const onSubmit = (data: TSMovieSchema) => {

  //   console.log("submitting", data); // ← დაამატე
  //   movieMutation.mutate(data);
  // };
  const onSubmit = (data: TSMovieSchema) => {
    const finalData = {
      ...data,
    };
    console.log("submitting", data); // ← დაა
  
    movieMutation.mutate(finalData);
  };
  console.log("errors", errors);
  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
  };
};
