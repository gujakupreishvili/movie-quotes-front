import { Close, TSQuoteSchema } from "@/components/Form/QuoteForm/type";

import { createQuoteRequest } from "@/services/createQuoteRequest";
import { ErrorType } from "@/types";
import { quoteValidationSchema } from "@/utils/validation/quoteValidationSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useForm } from "react-hook-form";
import { useTranslation } from "next-i18next";
import { WriteQuoteTranslations } from "@/types/WriteQuoteTranslateType/type";
import {
  GETMOVIEBYID_SHOW_QUERY_KEY,
  NEWSFEED_SHOW_QUERY_KEY,
} from "@/config/queryKeyConfig";
import { useEffect } from "react";

export const useCreateQuote = ({ onClose }: Close) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t } = useTranslation("createQuote");
  const typedT = t as (key: keyof WriteQuoteTranslations) => string;
  const movieId = router.query.id ? Number(router.query.id) : null;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<TSQuoteSchema>({
    resolver: zodResolver(quoteValidationSchema(t)),
  });

  useEffect(() => {
    if (movieId) {
      setValue("movie_id", movieId);
    }
  }, [movieId, setValue]);

  const quoteMutation = useMutation({
    mutationFn: (data: TSQuoteSchema) => {
      const finalData = movieId ? { ...data, movie_id: movieId } : data;
      return createQuoteRequest(router.locale ?? "en", finalData);
    },
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({
        queryKey: [NEWSFEED_SHOW_QUERY_KEY],
      });
      queryClient.invalidateQueries({
        queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY],
      });
      onClose?.();
    },
    onError: (error: ErrorType) => {
      // i will add toast notification here
      console.log(error?.response?.data);
    },
  });

  const onSubmit = (data: TSQuoteSchema) => {
    quoteMutation.mutate(data);
  };
  return {
    register,
    handleSubmit,
    errors,
    onSubmit,
    typedT,
    movieId,
  };
};
