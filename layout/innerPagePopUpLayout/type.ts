import { ComponentType, ReactNode } from "react";

export type InnerPagePopUpLayoutProps = {
  children: ReactNode;
  name?:string;
  onClose: () => void;
  removeSlot?: React.ReactNode;
  edit?: ComponentType; 
  quoteId?:number ;
  onEditOpen?: () => void;
}