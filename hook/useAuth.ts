import { STORAGE_KEYS } from "@/config/storageKeys";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const [isAuth, setIsAuth] = useState(false);

  const checkAuth = () => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    setIsAuth(!!token);
  };

  useEffect(() => {
    checkAuth();
    window.addEventListener("storage", checkAuth);
    window.addEventListener("auth-change", checkAuth);
    window.dispatchEvent(new Event("auth-change"));

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("auth-change", checkAuth);
    };
  }, []);

  return { isAuth };
};
