import { ROUTES } from "@/config/routesConfig";
import { useRouter } from "next/router";

export const useCheckRoute = () => {
  const router = useRouter();
  const isMoviesPage = router.pathname === ROUTES.MOVIES || router.pathname.startsWith("/movies/");
  const isNewsFeed = router.pathname === ROUTES.NEWSFEED;
  const isProfile = router.pathname ===  ROUTES.PROFILE

  return  {
    isMoviesPage,
    isNewsFeed,
    isProfile
  }

}