import { SearchInputProps } from "./type";

export default function SearchInput({
  onChange,
  value,
  placeholder,
  className,
  type
}: SearchInputProps) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={className}
    />
  );
}