import { useAuth } from "@/hook/useAuth";
import { headerTranslateType } from "@/types/HeaderTranslateType/headerTranstaletType";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";

export const useHeader = () => {
  const { isAuth } = useAuth();
  const router = useRouter();
  const { t } = useTranslation("header");
  const typedT = t as (key: keyof headerTranslateType) => string;
  const isHomePage = router.pathname === "/";
  
  return {
    typedT,
    isAuth,
    isHomePage,
  };
};
