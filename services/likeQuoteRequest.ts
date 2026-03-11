import { axiosInstance } from "@/lib/axiosInstance"

export const likeQuoteRequest = (id:number) => {
  return axiosInstance.post(`/api/quote/${id}/like`)
}