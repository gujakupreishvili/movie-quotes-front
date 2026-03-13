import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { updateQuoteValidationSchema } from "@/utils/validation/quoteValidationSchema";
import { updateQuoteRequest } from "@/services/updateQuoteRequest";
import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { QuoteFormProps } from "@/components/Form/QuoteForm/type";
import { TSUpdateQuoteSchema } from "./type";
import { useTranslation } from "next-i18next";

export const useUpdateQuoteForm = ({
  onClose,
  defaultValues,
}: QuoteFormProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { t } = useTranslation("createQuote"); 

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty },
    reset,
  } = useForm<TSUpdateQuoteSchema>({
    resolver: zodResolver(updateQuoteValidationSchema(t)),
  });

  useEffect(() => {
    if (defaultValues) {
      reset({
        quote: {
          en: defaultValues.quote_en ?? "",
          ka: defaultValues.quote_ka ?? "",
        },
        movie_id: defaultValues.movie_id,
      });
    }
  }, [defaultValues, reset]);

  const mutation = useMutation({
    mutationFn: (data: TSUpdateQuoteSchema) => {
      const formData = new FormData();
      formData.append("quote[en]", data.quote.en);
      formData.append("quote[ka]", data.quote.ka);
      formData.append("movie_id", String(data.movie_id));
      if (data.quote_image instanceof FileList && data.quote_image[0]) {
        formData.append("quote_image", data.quote_image[0]);
      }
      return updateQuoteRequest(
        defaultValues!.id,
        router.locale ?? "en",
        formData
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY],
      });
      onClose?.();
    },
  });

  const onSubmit = handleSubmit((data) => mutation.mutate(data));

  return { register, errors, onSubmit, isPending: mutation.isPending , isDirty };
};
