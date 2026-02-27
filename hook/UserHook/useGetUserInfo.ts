import { GETUSERINFO_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getUserInfo } from "@/services/getUserInfo";
import { User } from "@/types/UserType.ts/type";
import { useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { useState } from "react";

export const useGetUserInfo = () => {
  const [activeEdit, setActiveEdit] = useState<'username' | 'email' | 'password' | null>(null);
  const { data } = useQuery<AxiosResponse<User>>({
    queryKey: [GETUSERINFO_SHOW_QUERY_KEY],
    queryFn: () => getUserInfo(),
  });

  const handleSetActiveEdit = (field: 'username' | 'email' | 'password') => {
    setActiveEdit(field);
  };

  const handleCancelEdit = () => {
    setActiveEdit(null);
  };
  const loginWithGoogle = !!data?.data.google_id;
  return { data , loginWithGoogle , activeEdit, handleSetActiveEdit, handleCancelEdit };
};
