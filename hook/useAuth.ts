import { STORAGE_KEYS } from "@/config/storageKeys";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    setIsAuth(!!token);
  }, []);

  return {
    isAuth,
  };
};
