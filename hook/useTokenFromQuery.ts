import { ROUTES } from "@/config/routesConfig";
import { STORAGE_KEYS } from "@/config/storageKeys";
import { useRouter } from "next/router";
import { useEffect } from "react";

export const useTokenFromQuery = () => {
  const router = useRouter();
  const checkToken = () => {
    const { token } = router.query;
    if (token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token as string);
      window.dispatchEvent(new Event("auth-change"));
      router.replace(ROUTES.NEWSFEED, undefined, { shallow: true });
    }
  };

  useEffect(() => {
    checkToken();
  }, [router.query]);
};
