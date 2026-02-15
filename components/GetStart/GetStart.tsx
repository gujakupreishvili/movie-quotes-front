import { Button } from "@/components";
import { useGetStart } from "./useGetStart";
import LoginModal from "@/modal/authModal/LoginModal";

export default function GetStart() {
  const { isModalOpen, handleGetStarted } = useGetStart();
  return (
    <>
      <Button
        className="bg-red px-4 h-9 pt-0.5 text-white rounded font-family-helvetica font-normal cursor-pointer lg:mt-5"
        text="Get Started"
        type="button"
        onClick={handleGetStarted}
      />
      {isModalOpen && <LoginModal />}
    </>
  );
}
