import { axiosInstance } from "@/lib/axiosInstance";

export const updateQuoteRequest = (
  id: number,
  locale: string,
  data: FormData
) => {
  const finalLocale = locale || "en";
  return axiosInstance.put(`/api/quote/${id}/${finalLocale}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
