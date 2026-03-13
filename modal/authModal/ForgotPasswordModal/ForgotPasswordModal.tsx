import { ArrowLeftIcon } from "@/components";
import ForgotPasswordForm from "@/components/Form/ForgotPasswordForm/ForgotPasswordForm";
import { useForgotPassword } from "@/components/Form/ForgotPasswordForm/useForgotPasswordForm";
import Link from "next/link";
import SuccesMessage from "./SuccesMessage";

export default function ForgotPasswordModal() {
  const { send, handleSubmit, onSubmit, register, errors, typedT, isDesktop } =
    useForgotPassword();

  return (
    <>
      {!send ? (
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-white font-family-helvetica font-medium text-4xl text-center">
            {typedT("forgotpassword")}
          </h1>
          <p className="text-gray600 font-family-helvetica font-normal text-base mt-2 w-[85%] text-center">
            {typedT("enterEmail")}
          </p>
          <ForgotPasswordForm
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
          className="flex justify-center lg:w-full w-[98%] py-15 lg:py-0 rounded-sm  "
          style={{
            backgroundImage: isDesktop
              ? "none"
              : "linear-gradient(195deg, #2d2b3a 0%, #24222f 40%, #1a1824 75%, #11101a 100%)",
          }}
        >
          <SuccesMessage typedT={typedT} />
        </div>
      )}
    </>
  );
}
