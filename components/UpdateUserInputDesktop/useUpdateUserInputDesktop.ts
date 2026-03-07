import { useState } from "react";
import { useTranslation } from "next-i18next";
import { ProfileTranslate } from "@/types/ProfileTranslateType/type";

export const useUpdateUserDesktop = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { t } = useTranslation("profile");
  const typedT = t as (key: keyof ProfileTranslate) => string;
  

  return {
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    typedT
  }
}