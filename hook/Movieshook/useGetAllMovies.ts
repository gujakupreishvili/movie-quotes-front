import { getMovies } from "@/services/moviesRequest";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { MoviesTranslateType } from "@/types/MoviesTranslateType/type";
import { useOpenPopUp } from "@/hook/useOpenPopUp";
import { MOVIES_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { useState } from "react";

export const useGetAllMovies = () => {
  const { t } = useTranslation("movies");
  const typedT = t as (key: keyof MoviesTranslateType) => string;
  const { isPopUp, handlePopUp } = useOpenPopUp();
  const router = useRouter();
  const locale = router.locale || "en";
  const [search, setSearch] = useState('');

  const { data, isLoading, error } = useQuery({
    queryKey: [MOVIES_SHOW_QUERY_KEY, locale ,search],
    queryFn: () => getMovies(locale, search),
  });
  return { data, isLoading, error, typedT, isPopUp, handlePopUp, setSearch };
};
