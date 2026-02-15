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
        <p className="text-gray700 text-sm font-family-inter font-normal">
          {label}
        </p>
      )}

      <div className="relative">
        <input
          type={inputType}
          placeholder={placeholder}
          {...register}
          className={`w-full border ${
            error ? "border-red300" : "border-gray300"
          } rounded-[0.625rem] px-3 py-4 pr-10 ${className} focus:border-indigo focus:border-3 focus:outline-none placeholder:text-gray500 placeholder:font-family-inter placeholder:font-normal`}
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
