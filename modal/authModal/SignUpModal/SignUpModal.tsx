import { GoogleButton } from "@/components";
import SignUpForm from "@/components/Form/SignUpForm/SignUpForm";
import { useSignUpForm } from "@/components/Form/SignUpForm/useSignUpForm";
import Link from "next/link";
import SuccessMessage from "./SuccessMessage";

export default function SignUpModal() {
  const { send, handleSubmit, onSubmit, register, errors, typedT, isDesktop } =
    useSignUpForm();

  return (
    <>
      {!send ? (
        <div className="  flex flex-col justify-center items-center w-full">
          <h1 className="text-white font-family-helvetica font-medium text-4xl">
            {typedT("createAccount")}
          </h1>
          <p className="text-gray600 font-family-helvetica font-normal text-base mt-2 w-[85%] text-center">
            {typedT("startYourJourney")}
          </p>
          <SignUpForm
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            register={register}
            errors={errors}
            typedT={typedT}
          />
          <GoogleButton text={typedT("signUpWithGoogle")} />
          <p className="text-gray600 font-normal font-family-helvetica text-base mt-6 ">
            {typedT("alreadyHaveAnAccount")}
            <Link
              href={"?modal=login"}
              className="text-blue underline cursor-pointer"
            >
              {typedT("login")}
            </Link>
          </p>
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
          <SuccessMessage typedT={typedT} />
        </div>
      )}
    </>
  );
}
