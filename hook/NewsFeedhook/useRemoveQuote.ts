import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { removeQuoteRequest } from "@/services/removeQuoteRequest";
import { ErrorType } from "@/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useRemoveQuote = (id: number) => {
  const queryClient = useQueryClient();

  const { mutate: removeQuote } = useMutation({
    mutationFn: () => removeQuoteRequest(Number(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY],
      });
    },
    onError: (error: ErrorType) => {
      console.log(error?.response?.data);
    },
  });

  return {
    removeQuote,
  };
};
