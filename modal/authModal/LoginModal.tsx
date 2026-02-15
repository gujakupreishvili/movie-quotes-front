import LoginForm from "@/components/Form/LoginForm/LoginForm";
import Authlayout from "@/layout/authlayout/Authlayout";

export default function LoginModal() {
  return (
    <Authlayout>
      <h1 className="text-white font-family-helvetica font-medium text-4xl ">
        Log in to your account
      </h1>
      <p className="text-gray600 font-family-helvetica font-normal text-base mt-2">
        Welcome back! Please enter your details.
      </p>
      <LoginForm />
    </Authlayout>
  );
}
