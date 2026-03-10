import { ROUTES } from "@/config/routesConfig";
import { useRouter } from "next/router";

export const useCheckRoute = () => {
  const router = useRouter();
  const isMoviesPage = router.pathname === ROUTES.MOVIES || router.pathname.startsWith("/movies/");
  const isNewsFeed = router.pathname === ROUTES.NEWSFEED;

  return  {
    isMoviesPage,
    isNewsFeed
  }

}