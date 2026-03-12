import { Button } from "@/components";
import { useGetStart } from "./useGetStart";
import AuthModal from "@/modal/authModal/AuthModal";

export default function GetStart() {
  const { modalParam, handleGetStarted, t } = useGetStart();

  return (
    <>
      <Button
        className="bg-red px-4 h-9 pt-0.5 text-white rounded font-family-helvetica font-normal hover:bg-red400 duration-200 cursor-pointer cursor-pointer lg:mt-5"
        text={t("start")}
        type="button"
        onClick={handleGetStarted}
      />
      {modalParam && <AuthModal />}
    </>
  );
}
