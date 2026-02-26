import { CATEGORIES_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getCategories } from "@/services/getCategories";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";

export const useAllCategories = () => {
  const router = useRouter();
  const locale = router.locale || "en";
  const { data, isLoading, error } = useQuery({
    queryKey: [CATEGORIES_SHOW_QUERY_KEY, locale],
    queryFn: () => getCategories(locale),
  });
  return { data, isLoading, error };
};
