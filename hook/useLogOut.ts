import { ROUTES } from "@/config/routesConfig";
import { STORAGE_KEYS } from "@/config/storageKeys";
import { logOutRequest } from "@/services/logOutRequest";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/router";

export const useLogOut = () => {
  const router = useRouter() 
  return useMutation({
    mutationFn: logOutRequest,
    onSuccess: () => {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      router.push(ROUTES.HOME)
    }
  })
}