import { ArrowLeftIcon } from "@/components";
import ResetPasswordForm from "@/components/Form/ResetPasswordForm/ResetPasswordForm";
import { useResetPasswordForm } from "@/components/Form/ResetPasswordForm/useResetPasswordForm";
import Link from "next/link";
import SuccessMessage from "./SuccessMessage";

export default function ResetPasswordModal() {
  const { send, handleSubmit, onSubmit, register, errors , typedT , isDesktop } =
    useResetPasswordForm();
  return (
    <>
      {!send ? (
        <div className="flex flex-col justify-center items-center w-full">
          <h1 className="text-white font-family-helvetica font-medium text-4xl text-center">
           {typedT("createNewPassword")}
          </h1>
          <p className="text-gray600 font-family-helvetica font-normal text-base mt-2 w-[85%] text-center">
           {typedT("differentPassword")}
          </p>
          <ResetPasswordForm
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            register={register}
            errors={errors}
            typedT={typedT}
          />
          <Link href={"?modal=login"} className="flex items-center gap-3 mt-7">
            <ArrowLeftIcon />
            <p className="text-gray600 font-family-helvetica font-normal text-base">
            {typedT("backLogin")}
            </p>
          </Link>
        </div>
      ) : (
        <div
        className="flex justify-center lg:w-full w-[98%] py-25 lg:py-0 rounded-sm  "
        style={{
          backgroundImage: isDesktop
            ? "none"
            : "linear-gradient(195deg, #2d2b3a 0%, #24222f 40%, #1a1824 75%, #11101a 100%)",
        }}
      >
        <SuccessMessage  typedT={typedT} />
        </div>
      )}
    </>
  );
}
