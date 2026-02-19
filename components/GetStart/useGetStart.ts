import { ROUTES } from "@/config/routesConfig";
import { isUserLoggedIn } from "@/hook/useIsUserLoggedIn";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

export const useGetStart = () => {
  const { t } = useTranslation("landing");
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
    t,
    handleGetStarted,
    modalParam,
  };
};
