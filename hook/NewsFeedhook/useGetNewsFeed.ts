import { NEWSFEED_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getNewsFeed } from "@/services/getNewsFeed";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";


export const useGetNewsFeed = (search: string = '') => {
  const router = useRouter();
  const locale = router.locale || "en";

  const {data, isLoading, error} = useQuery({
    queryKey: [NEWSFEED_SHOW_QUERY_KEY, locale, search],
    queryFn: () => getNewsFeed(locale, search),
  })
 return {data, isLoading, error};
}