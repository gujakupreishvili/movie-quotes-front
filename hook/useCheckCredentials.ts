import { useAuth } from "@/hook/useAuth";
import { useRouter } from "next/router";
import { useEffect } from "react";

export const useCheckCredentials = () => {
  const { isAuth } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuth) {
      router.push("/404");
    }
  }, [isAuth]);
};