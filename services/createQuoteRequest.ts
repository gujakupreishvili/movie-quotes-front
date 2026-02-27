import { TSQuoteSchema } from "@/components/Form/QuoteForm/type";
import { axiosInstance } from "@/lib/axiosInstance"

export const createQuoteRequest = (locale: string, data: TSQuoteSchema) =>{ 
  const finalLocale = locale || "en";
  const formData = new FormData();
  formData.append("quote[en]", data.quote.en);
  formData.append("quote[ka]", data.quote.ka);
  formData.append("movie_id", String(data.movie_id));
  formData.append("quote_image", data.quote_image[0]);
  return axiosInstance.post(`/api/quote/${finalLocale}`,formData,{
    headers: {
      "Content-Type": "multipart/form-data",
    },
  })
}