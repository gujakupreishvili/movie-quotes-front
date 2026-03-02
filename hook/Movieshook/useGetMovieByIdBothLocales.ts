import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getMovieByIdBothLocales } from "@/services/updateMovieRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useOpenPopUp } from "@/hook/useOpenPopUp";

export const useGetMovieByIdBothLocales = () => {
  const route = useRouter();
  const { id } = route.query;
  const { isPopUp, handlePopUp } = useOpenPopUp();

  const { data } = useQuery({
    queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY, id],
    queryFn: () => getMovieByIdBothLocales(Number(id)),
    enabled: !!id,
  });

  return { data, isPopUp, handlePopUp };
};