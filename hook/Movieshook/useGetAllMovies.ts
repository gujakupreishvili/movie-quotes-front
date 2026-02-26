import { getMovies } from "@/services/moviesRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { moviesTranslateType } from "@/types/MoviesTranslateType/moviesTranslateType";
import { useOpenPopUp } from "@/hook/useOpenPopUp";
import { MOVIES_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";

export const useGetAllMovies = () => {
  const { t } = useTranslation("movies");
  const typedT = t as (key: keyof moviesTranslateType) => string;
  const { isPopUp, handlePopUp } = useOpenPopUp();
  const router = useRouter();
  const locale = router.locale || "en";
  const { data, isLoading, error } = useQuery({
    queryKey: [MOVIES_SHOW_QUERY_KEY, locale],
    queryFn: () => getMovies(locale),
  });
  return { data, isLoading, error, typedT, isPopUp, handlePopUp };
};
