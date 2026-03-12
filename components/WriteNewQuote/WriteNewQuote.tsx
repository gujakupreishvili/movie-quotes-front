import { WriteIcon } from "@/components";
import { useOpenPopUp } from "@/hook/useOpenPopUp";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";

import QuoteForm from "../Form/QuoteForm/QuoteForm";
import { useTranslation } from "next-i18next";
import { WriteQuoteTranslations } from "@/types/WriteQuoteTranslateType/type";

export default function WriteNewQuote() {
  const { isPopUp, handlePopUp } = useOpenPopUp();
  const { t } = useTranslation("createQuote");
  const typedT = t as (key: keyof WriteQuoteTranslations) => string;
  return (
    <>
      <div
        onClick={handlePopUp}
        className="flex items-center px-4 gap-4 lg:w-full lg:bg-gray800 lg:h-11 rounded-[0.625rem] cursor-pointer"
      >
        <WriteIcon />
        <p className="text-white font-normal font-family-helvetica text-base ">
          {typedT("writeNewQuote")}
        </p>
      </div>
      {isPopUp && (
        <InnerPagePopUpLayout
          name={typedT("writeNewQuote")}
          onClose={handlePopUp}
        >
          <QuoteForm onClose={handlePopUp} />
        </InnerPagePopUpLayout>
      )}
    </>
  );
}
