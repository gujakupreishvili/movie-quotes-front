import { GETUSERINFO_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getUserInfo } from "@/services/getUserInfo";
import { User } from "@/types/UserType.ts/type";
import { useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";

export const useGetUserInfo = () => {
  const { data } = useQuery<AxiosResponse<User>>({
    queryKey: [GETUSERINFO_SHOW_QUERY_KEY],
    queryFn: () => getUserInfo(),
  });
  const loginWithGoogle = !!data?.data.google_id;
  return { data , loginWithGoogle};
};
