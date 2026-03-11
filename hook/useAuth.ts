import { STORAGE_KEYS } from "@/config/storageKeys";
import { useEffect, useState } from "react";

export const useAuth = () => {
  const [isAuth, setIsAuth] = useState(false);

  const checkAuth = () => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    setIsAuth(!!token);
  };

  useEffect(() => {
    const handleAuth = () => {
      checkAuth();
    };
    window.addEventListener("storage", handleAuth);
    window.addEventListener("auth-change", handleAuth);
    handleAuth();
    return () => {
      window.removeEventListener("storage", handleAuth);
      window.removeEventListener("auth-change", handleAuth);
    };
  }, []);

  return { isAuth };
};
