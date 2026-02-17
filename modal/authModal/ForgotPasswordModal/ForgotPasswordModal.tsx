import { ArrowLeftIcon } from "@/components";
import ForgotPasswordForm from "@/components/Form/ForgotPasswordForm/ForgotPasswordForm";
import { useForgotPassword } from "@/components/Form/ForgotPasswordForm/useForgotPasswordForm";
import Link from "next/link";
import SuccesMessage from "./SuccesMessage";

export default function ForgotPasswordModal() {
  const { send, handleSubmit, onSubmit, register, errors } =
    useForgotPassword();

  return (
    <>
      {!send ? (
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-white font-family-helvetica font-medium text-4xl">
            Forgot password?
          </h1>
          <p className="text-gray600 font-family-helvetica font-normal text-base mt-2 w-[85%] text-center">
            Enter the email and we&apos;ll send an email with instructions to reset
            your password
          </p>
          <ForgotPasswordForm
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            register={register}
            errors={errors}
          />
          <Link href={"?modal=login"} className="flex items-center gap-3 mt-7">
            <ArrowLeftIcon />
            <p className="text-gray600 font-family-helvetica font-normal text-base">
              Back to log in
            </p>
          </Link>
        </div>
      ) : (
        <div>
          <SuccesMessage />
        </div>
      )}
    </>
  );
}
