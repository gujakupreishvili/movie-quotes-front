import { axiosInstance } from "@/lib/axiosInstance";

export const getNewsFeed = (search: string) => {
  const params = search ? { 'filter[search]': search } : {};

  return Promise.all([
    axiosInstance.get(`/api/quotes/en`, { params }),
    axiosInstance.get(`/api/quotes/ka`, { params }),
  ]);
}