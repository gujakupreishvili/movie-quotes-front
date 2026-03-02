import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { updateMovieRequest } from "@/services/updateMovieRequest";
import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { useOpenPopUp } from "../useOpenPopUp";

export const useUpdateMovie = () => {
  const router = useRouter();
  const { id, locale } = router.query;
  const queryClient = useQueryClient();
  const { isPopUp, handlePopUp } = useOpenPopUp();

  const { mutate: updateMovie, isPending } = useMutation({
    mutationFn: (data: FormData) => 
      updateMovieRequest(Number(id), String(locale), data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY] });
    },
  });

  return {
    updateMovie,
    isPending,
    handlePopUp,
    isPopUp
  };
};