import { Button, Input } from "@/components";
import type { forgotPasswordProps, TSforgotPasswordSchema } from "./type";

export default function ForgotPasswordForm({
  handleSubmit,
  onSubmit,
  register,
  errors,
}: forgotPasswordProps) {
  return (
    <form
      className="flex flex-col items-start w-full gap-6 mt-4 max-w-93.75"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        register={register("email")}
        label="Email"
        placeholder="Example@gmail.com"
        type="text"
        error={errors.email}
      />
      <Button
        type="submit"
        text="Send instructions"
        className="w-full bg-red text-white text-base font-family-helvetica font-medium py-1.5 rounded-xs"
      />
    </form>
  );
}
