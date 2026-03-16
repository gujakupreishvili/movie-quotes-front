import { Button, CloseEyeIcon, Input } from "@/components";
import { signUpProps } from "./type";

export default function SignUpForm({
  handleSubmit,
  onSubmit,
  register,
  errors,
  typedT
}: signUpProps) {
  return (
    <form
      className="flex flex-col items-start w-full gap-6 mt-4 "
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        register={register("name")}
        label={typedT("userName")}
        placeholder={typedT("userNamePlaceholder")}
        type="text"
        error={errors.name}
      />
      <Input
        register={register("email")}
        label={typedT('email')}
        placeholder={typedT("emailPlaceholder")}
        type="email"
        error={errors.email}
      />
      <Input
        register={register("password")}
        label={typedT("createPassword")}
        placeholder={typedT("passwordPlaceholder")}
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.password}
      />
      <Input
        register={register("password_confirmation")}
        label={typedT("confirmPassword")}
        placeholder={typedT("confirmPasswordPlaceholder")}
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.password_confirmation}
      />
       {errors.root &&  <p className="text-sm -mt-5 text-red">{errors.root.message}</p>}
      <Button
        type="submit"
        text={typedT("register")}
        className="w-full bg-red text-white text-base font-family-helvetica font-medium py-1.5 rounded-xs hover:bg-red-400 cursor-poiner duration-200"
      />
    </form>
  );
}
