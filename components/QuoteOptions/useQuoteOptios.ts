import { useOpenPopUp } from "@/hook/useOpenPopUp";
import { useState } from "react";

export const useQuoteOptions = ({ onClose }: { onClose: () => void }) => {
  const [check, setCheck] = useState<string | null>(null);

  const { isPopUp, handlePopUp } = useOpenPopUp();

  const handleClose = () => {
    handlePopUp();
    onClose();
  };

  const handleOptionClick = (type: string) => {
    setCheck(type);
    handlePopUp();
  };
  return {
    check,
    setCheck,
    isPopUp,
    handlePopUp,
    handleClose,
    handleOptionClick,
  };
};
