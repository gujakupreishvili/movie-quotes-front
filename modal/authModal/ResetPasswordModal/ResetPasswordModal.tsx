import { ArrowLeftIcon } from "@/components";
import ResetPasswordForm from "@/components/Form/ResetPasswordForm/ResetPasswordForm";
import { useResetPasswordForm } from "@/components/Form/ResetPasswordForm/useResetPasswordForm";
import Link from "next/link";
import SuccessMessage from "./SuccessMessage";

export default function ResetPasswordModal() {
  const { send, handleSubmit, onSubmit, register, errors } =
    useResetPasswordForm();
  return (
    <>
      {!send ? (
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-white font-family-helvetica font-medium text-4xl">
            Create new password
          </h1>
          <p className="text-gray600 font-family-helvetica font-normal text-base mt-2 w-[85%] text-center">
            Your new password must be different from previous used passwords
          </p>
          <ResetPasswordForm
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
        <SuccessMessage />
      )}
    </>
  );
}
