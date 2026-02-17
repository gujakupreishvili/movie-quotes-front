import { Button, GoogleIcon } from "@/components";
import { useGoogleLogin } from "./useGoogleLogin";
import { googleProps } from "./type";

export default function GoogleButton({ text }: googleProps) {
  const { handleGoogleLogin } = useGoogleLogin();

  return (
    <Button
      onClick={handleGoogleLogin}
      className="border border-white flex items-center justify-center text-white h-10 gap-2 w-full mt-4 rounded-xs text-base font-family-helvetica font-normal"
      type="button"
      text={text}
      icon={GoogleIcon}
    />
  );
}
