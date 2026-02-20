import { QUERY } from "@/config/queryKeyConfig";
import { getMovies } from "@/services/moviesRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { moviesTranslateType } from "@/types/MoviesTranslateType/moviesTranslateType";

export const useGetAllMovies = () => {
  const { t } = useTranslation("movies");
  const typedT = t as (key: keyof moviesTranslateType) => string;
  const router = useRouter();
  const locale = router.locale || "en";
  const { data, isLoading, error } = useQuery({
    queryKey: [QUERY.MOVIES, locale],
    queryFn: () => getMovies(locale),
  });
  return { data, isLoading, error, typedT };
};
