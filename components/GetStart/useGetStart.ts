import { isUserLoggedIn } from "@/hook/useIsUserLoggedIn";
import { useRouter } from "next/router";
import { useState } from "react";

export const useGetStart = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleGetStarted = () => {
    const isLoggedIn = isUserLoggedIn();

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
