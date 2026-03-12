import { Movie } from "@/components/MoviesInnerInfo/type";
import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getMovieById } from "@/services/getMovieById";
import { useQuery } from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";
import { ROUTES } from "@/config/routesConfig";

export const useGetMovieById = () => {
  const route = useRouter();
  const { id } = route.query;
  const { t } = useTranslation("movieInner");
  const typedT = t as (key: keyof MovieInnerTranslate) => string;

  const { data, isLoading } = useQuery<AxiosResponse<{ movie: Movie }>>({
    queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY, id, route.locale],
    queryFn: async () => {
      try {
        return await getMovieById(Number(id), route.locale ?? "en");
      } catch (error) {
        const status = (error as AxiosError)?.response?.status;
        if (status === 403 || status === 401 ) {
          route.replace(ROUTES.FORBIDDEN);
        } else if (status === 404) {
          route.replace(ROUTES.NOTFOUND);
        }
        throw error;
      }
    },
    enabled: !!id,
    retry: false,
  });

  return {
    data,
    typedT,
    isLoading,
  };
};