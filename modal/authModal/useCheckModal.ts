import { useSearchParams } from "next/navigation";
import { ModalType, ModalTypes } from "./type";

export const useCheckModal = () => {
  const searchParam = useSearchParams();
  const raw = searchParam.get("modal");

  const validValues = Object.values(ModalTypes) as string[];
  const modalParam = validValues.includes(raw ?? "") ? (raw as ModalType) : null;

  return {
    modalParam,
  };
};