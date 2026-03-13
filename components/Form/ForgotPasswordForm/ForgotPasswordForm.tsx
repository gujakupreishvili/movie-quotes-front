import { Button, Input } from "@/components";
import type { forgotPasswordProps, TSforgotPasswordSchema } from "./type";

export default function ForgotPasswordForm({
  handleSubmit,
  onSubmit,
  register,
  errors,
  typedT,
}: forgotPasswordProps) {
  return (
    <form
      className="flex flex-col items-start w-full gap-6 mt-4 max-w-93.75"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Input
        register={register("email")}
        label={typedT("email")}
        placeholder={typedT("emailPlaceholder")}
        type="text"
        error={errors.email}
      />
      <Button
        type="submit"
        text={typedT("sendInstruction")}
        className="w-full bg-red text-white text-base font-family-helvetica font-medium py-1.5 rounded-xs hover:bg-red-400 cursor-poiner duration-200"
      />
    </form>
  );
}
