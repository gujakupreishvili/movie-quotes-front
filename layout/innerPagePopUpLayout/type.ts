import { ReactNode } from "react";

export type InnerPagePopUpLayoutProps = {
  children: ReactNode;
  name:string;
  onClose: () => void;
}