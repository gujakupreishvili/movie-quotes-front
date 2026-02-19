import { Header } from "@/components";
import SideBar from "@/components/SideBar/SideBar";
import { innerPageProps } from "./innerPageType";

export default function InnerPageLayout({ children }: innerPageProps) {
  return (
    <div>
      <Header />
      <div className="flex pt-32 bg-gray900 min-h-screen">
        <SideBar />
        {children}
      </div>
    </div>
  );
}
