import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}
export default function Authlayout({ children }: AuthLayoutProps) {
  return (
    <div className="fixed h-full bg-veryDark backdrop-blur-xs w-full z-50 top-0 bottom-0 flex  items-center justify-center">
      <div className="bg-darkPurple flex flex-col items-center justify-center px-20 py-10 rounded-xl max-w-140">{children}</div>
    </div>
  );
}
