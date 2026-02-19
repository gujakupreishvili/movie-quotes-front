import { useRouter } from "next/router";

export const useCheckRoute = () => {
  const router = useRouter();
  const isMoviesPage = router.pathname === "/movies";
  const isNewsFeed = router.pathname === "/news-feed";

  return  {
    isMoviesPage,
    isNewsFeed
  }

}