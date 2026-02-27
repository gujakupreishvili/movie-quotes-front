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
import { NEWSFEED_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";

export const useCreateQuote = ({ onClose }: Close) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t } = useTranslation("createQuote");
  const typedT = t as (key: keyof WriteQuoteTranslations) => string;

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<TSQuoteSchema>({
    resolver: zodResolver(quoteValidationSchema),
  });

  const quoteMutation = useMutation({
    mutationFn: (data: TSQuoteSchema) =>
      createQuoteRequest(router.locale ?? "en", data),
    onSuccess: () => {
      reset();
      queryClient.invalidateQueries({
        queryKey: [NEWSFEED_SHOW_QUERY_KEY],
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
  };
};
