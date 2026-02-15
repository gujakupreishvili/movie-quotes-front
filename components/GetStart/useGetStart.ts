import { checkUserIsLogin } from "@/hook/useCheckUserIsLogin";
import { useRouter } from "next/router";

export const useGetStart = () => {
  const router = useRouter();
  const handleGetStarted = () => {
    const isLoggedIn = checkUserIsLogin();

    if (isLoggedIn) {
      router.push("/dashboard");
    } else {
      router.push({
        pathname: router.pathname,
        query: { modal: "login" },
      });
    }
  };
  const modalParam = router.query.modal;
  return {
    handleGetStarted,
    modalParam,
  };
};
