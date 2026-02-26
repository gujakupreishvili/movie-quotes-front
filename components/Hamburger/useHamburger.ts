import { useEffect, useRef, useState } from "react";
import { useTranslation } from "next-i18next";
import { sideBarTranslateType } from "@/types/SideBarTranslateType/SideBarTranslateType";
import { useCheckRoute } from "@/hook/useCheckRoute";

export const useHamburger = () => {
  const { t } = useTranslation("sidebar");
  const typedT = t as (key: keyof sideBarTranslateType) => string;
  const { isNewsFeed, isMoviesPage } = useCheckRoute();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);

  const checkModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);

  return {
    typedT,
    isModalOpen,
    checkModal,
    modalRef,
    isMoviesPage,
    isNewsFeed,
  };
};
