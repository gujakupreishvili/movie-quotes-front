import { ReactNode } from "react";

export type innerPagePopUpLayoutProps = {
  children: ReactNode;
  name:string;
  onClose: () => void;
}