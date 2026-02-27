import { useState } from "react";

export const useOpenPopUp = () => {
  const [isPopUp, setIsPopUp] = useState(false);

  const handlePopUp = () => {
    setIsPopUp((prev) => !prev);
  };

  return { isPopUp, handlePopUp };
};
