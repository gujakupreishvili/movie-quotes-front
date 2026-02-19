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
        className="bg-darkPurple flex flex-col items-center justify-center px-20 py-10 rounded-xl max-w-140"
      >
        {children}
      </div>
    </div>
  );
}
