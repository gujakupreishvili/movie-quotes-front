import { buttonProps } from "./type";

export default function Button({
  type = "button",
  text,
  icon: Icon,
  className = "",
  pTagStyle,
  iconStyle,
  isSelected = false,
  onClick,
  disabled = false,
}: buttonProps) {
  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      className={`
         ${disabled ? "cursor-not-allowed opacity-70" : "cursor-pointer"}
        ${className}
        ${isSelected ? "bg-gray100" : ""}
      `}
    >
      {Icon && <Icon className={iconStyle} />}
      {text && <p className={pTagStyle}>{text}</p>}
    </button>
  );
}
