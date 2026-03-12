import { useGetQuoteById } from "@/hook/NewsFeedhook/useGetQuoteById";
import { useOpenPopUp } from "@/hook/useOpenPopUp";
import { useState } from "react";
import { QuoteOptionsProps } from "./type";


export const useQuoteOptions = ({ onClose, quoteId }: QuoteOptionsProps) => {
  const [check, setCheck] = useState<string | null>(null);
  const { isPopUp, handlePopUp } = useOpenPopUp();
  const { data } = useGetQuoteById(quoteId);

  const handleClose = () => {
    handlePopUp();
    onClose();
  };

  const handleOptionClick = (type: string) => {
    setCheck(type);
    handlePopUp();
  };

  const handleSwitchToEdit = () => {
    setCheck("edit");
  };

  return {
    check,
    setCheck,
    isPopUp,
    handlePopUp,
    handleClose,
    handleOptionClick,
    handleSwitchToEdit,
    data
  };
};
