import { useLogin } from "./useLoginForm";
import { Button, CloseEyeIcon, Input } from "@/components";
import Link from "next/link";
import { FieldError } from "react-hook-form";

export default function LoginForm() {
  const {
    onSubmit,
    handleSubmit,
    register,
    errors,
    rememberMe,
    setRememberMe,
    typedT,
  } = useLogin();
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-start w-full gap-6 mt-4"
    >
      <Input
        register={register("login")}
        label={typedT("email")}
        placeholder={typedT("emailPlaceholder")}
        type="text"
        error={errors.login}  
      />
      <Input
        register={register("password")}
        label={typedT("passwordPlaceholder")}
        placeholder={typedT("passwordPlaceholder")}
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.password}
      />
      {errors.root &&  <p className="text-sm -mt-5 text-red">{errors.root.message}</p>}
      <div className="flex justify-between w-full">
        <div className="flex gap-2">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <p className="text-base text-white font-family-helvetica font-medium">
            {typedT("rememberMe")}
          </p>
        </div>
        <Link
          href={"?modal=forgot"}
          className="text-base font-family-helvetica font-normal text-blue underline cursor-pointer"
        >
          {typedT("forgotPassword")}
        </Link>
      </div>
      <Button
        type="submit"
        text={typedT("signIn")}
        className="w-full bg-red text-white text-base font-family-helvetica font-medium py-1.5 rounded-xs hover:bg-red-400 cursor-poiner duration-200"
      />
    </form>
  );
}
