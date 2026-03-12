import { useQuery } from "@tanstack/react-query";
import { getQuoteByIdBothLocales } from "@/services/getQuoteByIdBothLocales";
import { QuoteBothLocales } from "@/components/GetQuote/type";
import { GETQOUTEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";

export const useGetQuoteById = (id: number) => {
  const {data} =  useQuery<QuoteBothLocales>({
    queryKey: [GETQOUTEBYID_SHOW_QUERY_KEY, id],
    queryFn: () => getQuoteByIdBothLocales(id),
    enabled: !!id, 
  });

  return {
    data
  }
};
