import { useRouter } from "next/router";
import { useEffect } from "react";

export const useTokenFromQuery = () => {
  const router = useRouter();
  const chekcToken = () => {
    const { token } = router.query;
    if (token) {
      localStorage.setItem("token", token as string);
      router.replace("/news-feed", undefined, { shallow: true });
    }
  };

  useEffect(() => {
    chekcToken();
  }, [router.query]);
};

