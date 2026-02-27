import { MOVIES_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getMovies } from "@/services/moviesRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";

export const useGetAllMovies = () => {
  const router = useRouter();
  const locale = router.locale || "en";
  const { data, isLoading, error } = useQuery({
    queryKey: [MOVIES_SHOW_QUERY_KEY, locale],
    queryFn: () => getMovies(locale),
  });
  return { data, isLoading, error };
};
