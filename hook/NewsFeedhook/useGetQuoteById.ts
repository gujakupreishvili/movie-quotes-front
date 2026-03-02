import { useQuery } from "@tanstack/react-query";
import { getQuoteByIdBothLocales } from "@/services/getQuoteByIdBothLocales";

export const useGetQuoteById = (id: number) => {
  const {data} =  useQuery({
    queryKey: ["quote", id],
    queryFn: () => getQuoteByIdBothLocales(id),
    enabled: !!id, 
  });

  return {
    data
  }
};
