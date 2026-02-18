import { useAuth } from "@/hook/useAuth";
import { headerTranslateType } from "@/types/HeaderTranslateType/headerTranstaletType";
import { useTranslation } from "next-i18next";
import { useEffect } from "react";

export const useHeader = () => {
  const {isAuth} = useAuth();
  const { t } = useTranslation("header");
  const typedT = t as (key: keyof headerTranslateType) => string;

  return {
    typedT,
    isAuth,
  };
};
