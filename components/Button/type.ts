export type buttonProps = {
  text?: string;
  icon?: React.ElementType | undefined;
  className?: string;
  pTagStyle?: string;
  iconStyle?: string;
  isSelected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  type: "button" | "submit" | "reset";
};
