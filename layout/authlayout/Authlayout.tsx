import { ReactNode } from "react";
import { useClose } from "./useClose";

interface AuthLayoutProps {
  children: ReactNode;
}
export default function Authlayout({ children }: AuthLayoutProps) {
  const { handleBackdropClick, modalRef } = useClose();

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed h-full bg-veryDark backdrop-blur-xs w-full z-50 top-0 bottom-0 flex items-center justify-center"
    >
      <div
        ref={modalRef}
        className="bg-darkPurple flex flex-col items-center justify-center lg:px-20 px-8 lg:py-10 lg:rounded-xl w-full h-screen lg:h-auto lg:max-w-140"
      >
        {children}
      </div>
    </div>
  );
}
