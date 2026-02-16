import { Button, CloseEyeIcon, Input } from "@/components";
import { signUpProps } from "./type";

export default function SignUpForm({
  handleSubmit,
  onSubmit,
  register,
  errors,
}: signUpProps) {
  return (
    <form
      className="flex flex-col items-start w-full gap-6 mt-4 max-w-93.75"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        register={register("name")}
        label="Username"
        placeholder="Your username"
        type="text"
        error={errors.name}
      />
      <Input
        register={register("email")}
        label="Email"
        placeholder="Example@gmail.com"
        type="email"
        error={errors.email}
      />
      <Input
        register={register("password")}
        label="Create Password"
        placeholder="At least 8 & max.15 lower case characters"
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.password}
      />
      <Input
        register={register("password_confirmation")}
        label="Confirm password"
        placeholder="Confirm password"
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.password_confirmation}
      />
      <Button
        type="submit"
        text="Register"
        className="w-full bg-red text-white text-base font-family-helvetica font-medium py-1.5 rounded-xs"
      />
    </form>
  );
}
