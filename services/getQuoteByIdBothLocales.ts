import { axiosInstance } from "@/lib/axiosInstance";

export const getQuoteByIdBothLocales = async (id: number) => {
  const [enResponse, kaResponse] = await Promise.all([
    axiosInstance.get(`/api/quote/${id}/en`),
    axiosInstance.get(`/api/quote/${id}/ka`),
  ]);
  return {
    ...enResponse.data.quote,
    quote_en: enResponse.data.quote.quote, 
    quote_ka: kaResponse.data.quote.quote, 
  };
};
