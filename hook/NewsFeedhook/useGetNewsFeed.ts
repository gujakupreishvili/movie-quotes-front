import { NEWSFEED_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getNewsFeed } from "@/services/getNewsFeed";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router";


export const useGetNewsFeed = () => {
  const router = useRouter();
  const locale = router.locale || "en";
  const search = (router.query.search as string) || '';

  const {data, isLoading, error} = useQuery({
    queryKey: [NEWSFEED_SHOW_QUERY_KEY, locale, search],
    queryFn: () => getNewsFeed(locale, search),
  })
 return {data, isLoading, error};
}