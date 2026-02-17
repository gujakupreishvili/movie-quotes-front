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
          className={`w-full border ${
            error ? "border-red300" : "border-blue100"
          } rounded-sm px-3 py-2 pr-10 ${className} focus:border-indigo focus:border-3 focus:outline-none placeholder:text-gray500 placeholder:font-family-inter placeholder:font-normal bg-gray300`}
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
