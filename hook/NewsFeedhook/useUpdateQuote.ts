import { GETQOUTEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { updateQuoteRequest } from "./../../services/updateQuoteRequest";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";

export const useUpdateQuote = (quoteId: number) => {
  const router = useRouter();
  const locale = router.locale || "en";
  const movieId = Number(router.query.id); 
  const queryClient = useQueryClient();
  
  const { mutate: updateQuote, isPending } = useMutation({
    mutationFn: (data: FormData) =>
      updateQuoteRequest(quoteId, locale, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GETQOUTEBYID_SHOW_QUERY_KEY, quoteId],
      });
    },
  });

  return {
    updateQuote,
    isPending,
    movieId,
  };
};