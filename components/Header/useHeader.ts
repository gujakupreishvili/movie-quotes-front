import { useAuth } from "@/hook/useAuth";
import { useLogOut } from "@/hook/useLogOut";
import { useNotifications } from "@/hook/useNotifiaction";
import { useGetUserInfo } from "@/hook/UserHook/useGetUserInfo";
import { headerTranslateType } from "@/types/HeaderTranslateType/headerTranstaletType";
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";

export const useHeader = () => {
  const { isAuth } = useAuth();
  const router = useRouter();
  const { t } = useTranslation("header");
  const typedT = t as (key: keyof headerTranslateType) => string;
  const isHomePage = router.pathname === "/";
  const { data } = useGetUserInfo();
  const { unreadCount } = useNotifications(data?.data.id);
  const {mutate: logOut} = useLogOut()

  return {
    typedT,
    isAuth,
    isHomePage,
    unreadCount,
    logOut
  };
};
