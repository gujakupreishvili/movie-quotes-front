import { useAllCategories } from "@/hook/useAllCategories";
import { useState } from "react";
import { UseFormRegisterReturn } from "react-hook-form";

export const useChooseCategoris = (register: UseFormRegisterReturn) => {
  const [isOpne, setIsOpen] = useState(false);
  const { data } = useAllCategories();
  const [selectCategpries, setSelectCategories] = useState<number[]>([]);

  const handleCategoriesIsOpen = () => {
    setIsOpen((prev) => !prev);
  };

  const pushCategories = (id: number) => {
    setSelectCategories((prev) => {
      const updated = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];

      register.onChange({
        target: { name: register.name, value: updated },
      });

      return updated;
    });
  };
  const RemoveFromCategories = (id: number) => {
    setSelectCategories((prev) => prev.filter((item) => item !== id));
  };

  return {
    data,
    isOpne,
    handleCategoriesIsOpen,
    pushCategories,
    selectCategpries,
    RemoveFromCategories
  };
};
