import { Button, Error, WarningIcon } from "@/components";
import { usePasswordToggle } from "@/hook/usePasswordToogle";
import { inputProps } from "./type";

export default function Input({
  label,
  type = "text",
  className = "",
  rightIcon,
  placeholder,
  register,
  error,
}: inputProps) {
  const { inputType, togglePassword } = usePasswordToggle(type);
  return (
    <label className="flex flex-col gap-1 text-sm w-full">
      {label && (
        <p className="text-white text-regular font-family-helvetica font-normal">
          {label} <span className="text-red300">*</span>
        </p>
      )}

      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          {...register}
          className={`w-full ${
            error && "ring ring-red300" 
          } rounded-sm px-3 py-2 pr-10 ${className} duration-200 focus:outline-none placeholder:text-customGray placeholder:font-family-inter placeholder:font-normal bg-[#CED4DA]`}
        />

        {rightIcon &&
          (error ? (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <WarningIcon />
            </div>
          ) : (
            <Button
              type="button"
              onClick={togglePassword}
              className="absolute right-3 top-1/2 -translate-y-1/2"
              icon={rightIcon}
            />
          ))}
      </div>

      {error && <Error message={error.message} />}
    </label>
  );
}
