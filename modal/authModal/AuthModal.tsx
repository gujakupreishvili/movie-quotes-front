import LoginForm from "@/components/Form/LoginForm/LoginForm";
import Authlayout from "@/layout/authlayout/Authlayout";
import { useCheckModal } from "./useCheckModal";
import { ModalType } from "./type";
import { GoogleButton } from "@/components";
import ForgotPasswordModal from "./ForgotPasswordModal/ForgotPasswordModal";
import ResetPasswordModal from "./ResetPasswordModal/ResetPasswordModal";
import SignUpModal from "./SignUpModal/SignUpModal";
import IsActivatedModal from "./IsActivatedModal/IsActivatedModal";

export default function AuthModal() {
  const { modalParam } = useCheckModal();
  return (
    <Authlayout>
      {modalParam === ModalType.LOGIN && (
        <>
          <h1 className="text-white font-family-helvetica font-medium text-4xl ">
            Log in to your account
          </h1>
          <p className="text-gray600 font-family-helvetica font-normal text-base mt-2">
            Welcome back! Please enter your details.
          </p>
          <LoginForm />
          <GoogleButton text="Sign in with Google" />
          <p className="text-gray600 font-normal font-family-helvetica text-base mt-6 ">
            Already have an account?
            <span className="text-blue underline cursor-pointer">Sign up</span>
          </p>
        </>
      )}
      {modalParam === ModalType.FORGOT && <ForgotPasswordModal />}
      {modalParam === ModalType.RESET && <ResetPasswordModal />}
      {modalParam === ModalType.SIGNUP && <SignUpModal />}
      {modalParam === ModalType.ISACTIVATED && <IsActivatedModal />}
    </Authlayout>
  );
}
