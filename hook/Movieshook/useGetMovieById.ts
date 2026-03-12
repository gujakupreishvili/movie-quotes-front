import { Movie } from "@/components/MoviesInnerInfo/type";
import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getMovieById } from "@/services/getMovieById";
import { useQuery } from "@tanstack/react-query";
import { AxiosError, AxiosResponse } from "axios";
import { useRouter } from "next/router"
import { useTranslation } from "next-i18next";
import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";
import { useEffect } from "react";

export const useGetMovieById = () => {
  const route = useRouter();
  const { id } = route.query;
  const { t } = useTranslation("movieInner");
  const typedT = t as (key: keyof MovieInnerTranslate) => string;


  const {data,error ,isLoading} = useQuery<AxiosResponse<{ movie: Movie }>>({
    queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY, id, route.locale],
    queryFn: () => getMovieById(Number(id), route.locale ?? "en"),
    enabled: !!id,
    retry: false
  })

  useEffect(() => {
    if (error) {
      const status = (error as AxiosError)?.response?.status;
      if (status === 403) {
        route.replace("/forbidden");
      } else if (status === 404) {
        route.replace("/404");
      }
    }
  }, [error]);

  return{
    data,
    typedT,
    isLoading
  }
}