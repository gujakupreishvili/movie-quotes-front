import { axiosInstance } from "@/lib/axiosInstance"

export const removeQuoteRequest = (id:number) => {
  return axiosInstance.delete(`/api/quote/${id}`)
}