import { checkUserIsLogin } from "@/hook/useCheckUserIsLogin";
import { useRouter } from "next/router";
import { useState } from "react";

export const useGetStart = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleGetStarted = () => {
    const isLoggedIn = checkUserIsLogin();

    if (isLoggedIn) {
      router.push("/dashboard");
    } else {
      setIsModalOpen(true);
    }
  };
  return {
    handleGetStarted,
    isModalOpen,
  };
};
