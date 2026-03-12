import { useClosePopUp } from "@/hook/useClosePopUp";
import { useGetUserInfo } from "@/hook/UserHook/useGetUserInfo";
import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";
import { useTranslation } from "next-i18next";

export const useInnerPagePopUpLayout = ({onClose}:{onClose: () => void}) => {
  const { handleBackdropClick, modalRef } = useClosePopUp(onClose);
  const { t } = useTranslation("movieInner");
  const typedT = t as (key: keyof MovieInnerTranslate) => string;
  const {data} = useGetUserInfo()

  return{
    handleBackdropClick,
    modalRef,
    typedT,
    data
  }
}