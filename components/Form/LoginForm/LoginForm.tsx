import { useLogin } from "./useLoginForm";
import { Button, CloseEyeIcon, Input } from "@/components";
import Link from "next/link";

export default function LoginForm() {
  const {
    onSubmit,
    handleSubmit,
    register,
    errors,
    rememberMe,
    setRememberMe,
  } = useLogin();
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-start w-full gap-6 mt-4"
    >
      <Input
        register={register("login")}
        label="Email"
        placeholder="Example@gmail.com or username"
        type="text"
        error={errors.login}
      />
      <Input
        register={register("password")}
        label="Create Password"
        placeholder="must be 3 characters"
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.password}
      />
      <div className="flex justify-between w-full">
        <div className="flex gap-2">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
          />
          <p className="text-base text-white font-family-helvetica font-medium">
            Remember me
          </p>
        </div>
        <Link href={"?modal=forgot" } className="text-base font-family-helvetica font-normal text-blue underline cursor-pointer">
          Forgot Password?
        </Link>
      </div>
      <Button
        type="submit"
        text="Sig in"
        className="w-full bg-red text-white text-base font-family-helvetica font-medium py-1.5 rounded-xs"
      />
    </form>
  );
}
