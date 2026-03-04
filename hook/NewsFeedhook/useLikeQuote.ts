import { GETMOVIEBYID_SHOW_QUERY_KEY, GETQOUTEBYID_SHOW_QUERY_KEY, NEWSFEED_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { likeQuoteRequest } from "@/services/likeQuoteRequest";
import { useMutation, useQueryClient } from "@tanstack/react-query";


export const useLikeQuote = (quoteId: number) => {
  const queryClient = useQueryClient();

  const { mutate: likeQuote } = useMutation({
    mutationFn: () => likeQuoteRequest(quoteId),
    onSuccess: () => {

      queryClient.invalidateQueries({ queryKey: [NEWSFEED_SHOW_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY] });
      queryClient.invalidateQueries({ queryKey: [GETQOUTEBYID_SHOW_QUERY_KEY] });
    },
  });
  return {
    likeQuote,
  };
};
