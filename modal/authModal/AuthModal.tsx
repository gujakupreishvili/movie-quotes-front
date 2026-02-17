import Authlayout from "@/layout/authlayout/Authlayout";
import { useCheckModal } from "./useCheckModal";
import ForgotPasswordModal from "./ForgotPasswordModal/ForgotPasswordModal";
import ResetPasswordModal from "./ResetPasswordModal/ResetPasswordModal";
import SignUpModal from "./SignUpModal/SignUpModal";
import IsActivatedModal from "./IsActivatedModal/IsActivatedModal";
import { ModalTypes } from "./type";
import LoginModal from "./LoginModal/LoginModal";

export default function AuthModal() {
  const { modalParam } = useCheckModal();
  return (
    <Authlayout>
      {modalParam === ModalTypes.LOGIN && <LoginModal />}
      {modalParam === ModalTypes.FORGOT && <ForgotPasswordModal />}
      {modalParam === ModalTypes.RESET && <ResetPasswordModal />}
      {modalParam === ModalTypes.SIGNUP && <SignUpModal />}
      {modalParam === ModalTypes.ISACTIVATED && <IsActivatedModal />}
    </Authlayout>
  );
}
