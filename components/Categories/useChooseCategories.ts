import { useAllCategories } from "@/hook/useAllCategories";
import { useState } from "react";
import { UseChooseCategoriesProps } from "./type";



export const useChooseCategoris = ({ register, defaultGenres }: UseChooseCategoriesProps) => {
  const [isOpne, setIsOpen] = useState(false);
  const { data } = useAllCategories();
  const [selectCategpries, setSelectCategories] = useState<number[]>(defaultGenres ?? []);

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
    setSelectCategories((prev) => {
      const updated = prev.filter((item) => item !== id);

      register.onChange({
        target: { name: register.name, value: updated },
      });

      return updated;
    });

    register.onBlur({
      target: { name: register.name },
    });
  };

  return {
    data,
    isOpne,
    handleCategoriesIsOpen,
    pushCategories,
    selectCategpries,
    RemoveFromCategories,
  };
};