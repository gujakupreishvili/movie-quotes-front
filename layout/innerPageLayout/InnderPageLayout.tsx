import { Header } from "@/components";
import SideBar from "@/components/SideBar/SideBar";
import React, { ReactNode } from "react";
interface AuthLayoutProps {
  children: ReactNode;
}
export default function InnderPageLayout({ children }: AuthLayoutProps) {
  return (
    <div>
      <Header />
      <div className="flex pt-32 bg-gray900 h-screen">
        <SideBar />
        {children}
      </div>
    </div>
  );
}
