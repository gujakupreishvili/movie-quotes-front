import { TSUpdateUserSchema } from "@/types/UserType.ts/type";
import { UpdateUserInputDesktopProps } from "./type";

export default function UpdateUserInputDesktop({
  lable,
  field,
  register,
  errors,
}: UpdateUserInputDesktopProps) {
  return (
    <div className="flex flex-col mt-4">
      <p className="text-white font-family-helvetica text-base">{lable}</p>
      <input
        {...register(field as keyof TSUpdateUserSchema)}
        type={field === "password" ? "password" : "text"}
        className="bg-gray-300 text-black w-[80%] h-10 flex items-center rounded-sm px-4"
      />
      {errors[field as keyof typeof errors] && (
        <p className="text-red-500 text-sm mt-1">
          {errors[field as keyof typeof errors]?.message}
        </p>
      )}
      {field === "password" && (
        <>
          <p className="text-white font-family-helvetica text-base mt-3">
            Confrim password
          </p>
          <input
            type="password"
            className="bg-gray-300 text-black w-[80%] h-10 flex items-center rounded-sm px-4"
            {...register("password_confirmation")}
          />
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
