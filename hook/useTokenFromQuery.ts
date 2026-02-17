import { STORAGE_KEYS } from "@/config/storageKeys";
import { useRouter } from "next/router";
import { useEffect } from "react";

export const useTokenFromQuery = () => {
  const router = useRouter();
  const chekcToken = () => {
    const { token } = router.query;
    if (token) {
      localStorage.setItem(STORAGE_KEYS.TOKEN, token as string);
      router.replace("/news-feed", undefined, { shallow: true });
    }
  };

  useEffect(() => {
    chekcToken();
  }, [router.query]);
};

