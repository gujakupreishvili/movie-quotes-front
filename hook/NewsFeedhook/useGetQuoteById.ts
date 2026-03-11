import { useQuery } from "@tanstack/react-query";
import { getQuoteByIdBothLocales } from "@/services/getQuoteByIdBothLocales";
import { AxiosResponse } from "axios";
import { QuoteBothLocales } from "@/components/GetQuote/type";

export const useGetQuoteById = (id: number) => {
  const {data} =  useQuery<QuoteBothLocales>({
    queryKey: ["quote", id],
    queryFn: () => getQuoteByIdBothLocales(id),
    enabled: !!id, 
  });

  return {
    data
  }
};
