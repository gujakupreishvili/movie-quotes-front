import LoginForm from "@/components/Form/LoginForm/LoginForm";
import Authlayout from "@/layout/authlayout/Authlayout";
import { useCheckModal } from "./useCheckModal";
import { ModalType } from "./type";

export default function LoginModal() {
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
        </>
      )}
      {modalParam === ModalType.FORGOT && (
        <>
          <h1 className="text-white font-family-helvetica font-medium text-4xl ">
            forgot in to your account
          </h1>
          <p className="text-gray600 font-family-helvetica font-normal text-base mt-2">
            forgot back! Please enter your details.
          </p>
          <LoginForm />
        </>
      )}
    </Authlayout>
  );
}
