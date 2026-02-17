import { Button, CloseEyeIcon, Input } from "@/components";
import { resetPasswordProps } from "./type";

export default function ResetPasswordForm({
  handleSubmit,
  onSubmit,
  register,
  errors,
}: resetPasswordProps) {
  return (
    <form
      className="flex flex-col items-start w-full gap-6 mt-4 max-w-93.75"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        register={register("password")}
        label="New Password"
        placeholder="At least 8 & max.15 lower case characters"
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.password}
      />
      <Input
        register={register("confirmPassword")}
        label="Confrim Password"
        placeholder="repaet password"
        type="password"
        rightIcon={CloseEyeIcon}
        error={errors.confirmPassword}
      />
      <Button
        type="submit"
        text="Reset password"
        className="w-full bg-red text-white text-base font-family-helvetica font-medium py-1.5 rounded-xs"
      />
    </form>
  );
}
