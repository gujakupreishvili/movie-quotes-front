import { TSUpdateUserSchema } from "@/types/UserType.ts/type";
import { UpdateUserInputDesktopProps } from "./type";
import { CloseEyeIcon } from "@/components";
import { useState } from "react";
import { useUpdateUserDesktop } from "./useUpdateUserInputDesktop";

export default function UpdateUserInputDesktop({
  lable,
  field,
  register,
  errors,
}: UpdateUserInputDesktopProps) {
  const {
    showConfirmPassword,
    showPassword,
    setShowConfirmPassword,
    setShowPassword,
  } = useUpdateUserDesktop();

  return (
    <div className="flex flex-col mt-4">
      <p className="text-white font-family-helvetica text-base">{lable}</p>
      <div className="relative w-[80%]">
        <input
          {...register(field as keyof TSUpdateUserSchema)}
          type={
            field === "password" ? (showPassword ? "text" : "password") : "text"
          }
          className="bg-gray-300 text-black w-full h-10 flex items-center rounded-sm px-4 pr-9 outline-none"
        />
        {field === "password" && (
          <span
            onClick={() => setShowPassword((prev) => !prev)}
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <CloseEyeIcon />
          </span>
        )}
      </div>

      {errors[field as keyof typeof errors] && (
        <p className="text-red-500 text-sm mt-1">
          {errors[field as keyof typeof errors]?.message}
        </p>
      )}

      {field === "password" && (
        <>
          <p className="text-white font-family-helvetica text-base mt-6">
            Confirm password
          </p>
          <div className="relative w-[80%]">
            <input
              type={showConfirmPassword ? "text" : "password"}
              className="bg-gray-300 text-black w-full h-10 flex items-center rounded-sm px-4 outline-none pr-9"
              {...register("password_confirmation")}
            />
            <span
              onClick={() => setShowConfirmPassword((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <CloseEyeIcon />
            </span>
          </div>
          {errors.password_confirmation && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password_confirmation?.message}
            </p>
          )}
        </>
      )}
    </div>
  );
}
