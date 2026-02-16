import { Button, GoogleIcon } from "@/components";
import { googleProsp } from "./type";
import { useGoogleLogin } from "./useGoogleLogin";

export default function GoogleButton({ text }: googleProsp) {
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
