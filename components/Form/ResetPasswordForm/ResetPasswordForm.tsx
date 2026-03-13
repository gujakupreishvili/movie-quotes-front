import { Button, CloseEyeIcon, Input } from "@/components";
import { resetPasswordProps } from "./type";

export default function ResetPasswordForm({
  handleSubmit,
  onSubmit,
  register,
  errors,
  typedT
}: resetPasswordProps) {
  return (
    <form
      className="flex flex-col items-start w-full gap-6 mt-4 max-w-93.75"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        register={register("password")}
        label={typedT("password")}
        placeholder={typedT("passwordPlaceholder")}
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.password}
      />
      <Input
        register={register("confirmPassword")}
        label={typedT("confirm")}
        placeholder={typedT("confirmPasswordPlaceholder")}
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.confirmPassword}
      />
      <Button
        type="submit"
        text={typedT("resetPassword")}
        className="w-full bg-red text-white text-base font-family-helvetica font-medium py-1.5 rounded-xs hover:bg-red-400 cursor-poiner duration-200"
      />
    </form>
  );
}
