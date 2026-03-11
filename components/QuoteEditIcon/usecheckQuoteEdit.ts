import { useState } from "react";

export const useCheckQuoteEdit = ({
  onEditOpen,
}: {
  onEditOpen?: () => void;
}) => {
  const [isEditOpen, setIsEditOpen] = useState(false);

  const handleOpen = () => {
    onEditOpen?.();
    setIsEditOpen(true);
  };

  const handleClose = () => {
    setIsEditOpen(false);
  };

  return {
    isEditOpen,
    handleClose,
    handleOpen,
  };
};
