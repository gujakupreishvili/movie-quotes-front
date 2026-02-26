import { WriteIcon } from "@/components";
import { useOpenPopUp } from "@/hook/useOpenPopUp";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";

import QuoteForm from "@/components/Form/QuoteForm/QuoteForm";

export default function WriteNewQuote() {
  const { isPopUp, handlePopUp } = useOpenPopUp();
  return (
    <>
    <div onClick={handlePopUp} className="flex items-center px-4 gap-4 lg:w-full lg:bg-gray800 lg:h-11 rounded-[0.625rem] cursor-pointer">
      <WriteIcon />
      <p className="text-white font-normal font-family-helvetica text-base ">Write new quote</p>
    </div>
       {isPopUp && (
        <InnerPagePopUpLayout name="write new quote" onClose={handlePopUp}>
          <QuoteForm onClose={handlePopUp} />
        </InnerPagePopUpLayout>
      )}
    </>
  );
}
