import { useAuth } from "@/hook/useAuth";
import { usePathname } from "next/navigation";
import { useRouter } from "next/router";
import { useEffect, useRef } from "react";

export const useClose = () => {
  const router = useRouter();
  const pathname = usePathname();
  const modalRef = useRef<HTMLDivElement>(null);
  const { isAuth } = useAuth();

  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  useEffect(() => {
    if (isAuth) {
      router.replace("/news-feed");
    }
  }, [isAuth, router]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
      router.push(pathname);
    }
  };
  console.log(pathname, "pathname");
  console.log(router, "router");
  return {
    handleBackdropClick,
    modalRef,
  };
};
