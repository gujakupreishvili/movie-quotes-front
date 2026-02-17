import { GoogleButton } from "@/components";
import SignUpForm from "@/components/Form/SignUpForm/SignUpForm";
import { useSignUpForm } from "@/components/Form/SignUpForm/useSignUpForm";
import Link from "next/link";
import SuccessMessage from "./SuccessMessage";

export default function SignUpModal() {
  const { send, handleSubmit, onSubmit, register, errors } = useSignUpForm();
  return (
    <>
      {!send ? (
        <div className="flex flex-col justify-center items-center">
          <h1 className="text-white font-family-helvetica font-medium text-4xl">
            Create an account
          </h1>
          <p className="text-gray600 font-family-helvetica font-normal text-base mt-2 w-[85%] text-center">
            Start your journey!
          </p>
          <SignUpForm
            handleSubmit={handleSubmit}
            onSubmit={onSubmit}
            register={register}
            errors={errors}
          />
          <GoogleButton text="Sign up with Google" />
          <p className="text-gray600 font-normal font-family-helvetica text-base mt-6 ">
            Already have an account?
            <Link
              href={"?modal=login"}
              className="text-blue underline cursor-pointer"
            >
              Log in
            </Link>
          </p>
        </div>
      ) : (
        <SuccessMessage />
      )}
    </>
  );
}
