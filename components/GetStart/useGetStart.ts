import { ROUTES } from "@/config/routesConfig";
import { isUserLoggedIn } from "@/hook/useIsUserLoggedIn";
import { useRouter } from "next/router";

export const useGetStart = () => {
  const router = useRouter();
  const handleGetStarted = () => {
    const isLoggedIn = isUserLoggedIn();

    if (isLoggedIn) {
      router.push(ROUTES.NEWSFEED);
    } else {
      router.push({
        pathname: router.pathname,
        query: { modal: "login" },
      });
    }
  };
  const modalParam = router.query.modal;
  return {
    handleGetStarted,
    modalParam,
  };
};
