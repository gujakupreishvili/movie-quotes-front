import { useOpenPopUp } from "@/hook/useOpenPopUp";
import { useState } from "react";

export const useQuoteOptions = () => {
  const [check, setCheck] = useState<string | null>(null);

  const { isPopUp, handlePopUp } = useOpenPopUp();

  return{
    check,
    setCheck,
    isPopUp,
    handlePopUp
  }
}