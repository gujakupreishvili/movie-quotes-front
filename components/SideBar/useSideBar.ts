import { useCheckRoute } from "@/hook/useCheckRoute";
import { sideBarTranslateType } from "@/types/SideBarTranslateType/SideBarTranslateType";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";

export const useSideBar = () => {
  const { t } = useTranslation("sidebar");
  const typedT = t as (key: keyof sideBarTranslateType) => string;
  const {isNewsFeed, isMoviesPage} = useCheckRoute()

  return {
    typedT,
    isMoviesPage,
    isNewsFeed,
  };
};
