import { useState } from "react";
import { useTranslation } from "next-i18next";
import { sideBarTranslateType } from "@/types/SideBarTranslateType/SideBarTranslateType";

export const useHamburger = () => {
  const { t } = useTranslation("sidebar");
  const typedT = t as (key: keyof sideBarTranslateType) => string;
  const [isModalOpen, setIsMOdalOpen] = useState(false);
  const checkModal = () => {
    setIsMOdalOpen(!isModalOpen);
  };

  return {
    typedT,
    isModalOpen,
    checkModal,
  };
};
