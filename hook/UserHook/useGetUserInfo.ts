import { GETUSERINFO_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getUserInfo } from "@/services/getUserInfo";
import { useQuery } from "@tanstack/react-query";

export const useGetUserInfo = () => {
  const { data } = useQuery({
    queryKey: [GETUSERINFO_SHOW_QUERY_KEY],
    queryFn: () => getUserInfo(),
  });
  return { data };
};
