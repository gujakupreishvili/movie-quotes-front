import { NEWSFEED_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getNewsFeed } from "@/services/getNewsFeed";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";
import { useDebounce } from "@/hook/useDebounce";


export const useGetNewsFeed = () => {
  const router = useRouter();
  const locale = router.locale || "en";
  const search = (router.query.search as string) || '';
  const debouncedSearch = useDebounce(search);

  const {data, isLoading, error} = useQuery({
    queryKey: [NEWSFEED_SHOW_QUERY_KEY,  debouncedSearch],
    queryFn: () => getNewsFeed(debouncedSearch),
    placeholderData: keepPreviousData,
  })
  const currentData = locale === "en" ? data?.[0] : data?.[1];
 return {data: currentData, isLoading, error};
}