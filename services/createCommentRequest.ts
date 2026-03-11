import { TSCommentSchema } from "@/components/Quotecomment/type"
import { axiosInstance } from "@/lib/axiosInstance"

export const createCommentRequest = (id:number ,data: TSCommentSchema) => {
  return axiosInstance.post(`/api/quote/${id}/comment`, data)
}