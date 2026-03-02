import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getMovieByIdBothLocales } from "@/services/updateMovieRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";

export const useGetMovieByIdBothLocales = () => {
  const route = useRouter();
  const { id } = route.query;

  const { data } = useQuery({
    queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY, id],
    queryFn: () => getMovieByIdBothLocales(Number(id)),
    enabled: !!id,
  });

  return { data };
};