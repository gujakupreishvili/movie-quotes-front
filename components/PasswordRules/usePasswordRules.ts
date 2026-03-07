import { useTranslation } from "next-i18next";
import { PasswordRulesProps } from "./type";
import { ProfileTranslate } from "@/types/ProfileTranslateType/type";

export const usePasswordRules = ({watch}: PasswordRulesProps) => {
  const password = watch("password");
  const isMinLength = (password?.length ?? 0) >= 8;
  const isMaxLength = (password?.length ?? 0) <= 15;
  const { t } = useTranslation("profile");
  const typedT = t as (key: keyof ProfileTranslate) => string;

  return {
    isMinLength,
    isMaxLength,
    typedT
  }

}