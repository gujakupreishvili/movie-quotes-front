import { MOVIES_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { ROUTES } from "@/config/routesConfig";
import { removeMovieRequest } from "@/services/removeMovieRequest";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/router";

export const useRemoveMovie = () => {
  const route = useRouter();
  const { id } = route.query;
  const queryClient = useQueryClient();

  const {mutate: removeMovie,} = useMutation({
    mutationFn: () => removeMovieRequest(Number(id)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [MOVIES_SHOW_QUERY_KEY] });
      route.push(ROUTES.MOVIES);
    },
  });

  return {
    removeMovie,
  }
};
