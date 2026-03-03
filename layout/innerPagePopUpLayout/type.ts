import { ComponentType, ReactNode } from "react";

export type InnerPagePopUpLayoutProps = {
  children: ReactNode;
  name?:string;
  onClose: () => void;
  removeIcon?: ComponentType;
  edit?: ComponentType; 
  quoteId?:number ;
  onEditOpen?: () => void;
}