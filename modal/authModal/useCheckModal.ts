import { useSearchParams } from "next/navigation";
export const useCheckModal = () => {
  const searchParam = useSearchParams();
  const modalParam = searchParam.get("modal");

  return {
    modalParam,
  };
};
