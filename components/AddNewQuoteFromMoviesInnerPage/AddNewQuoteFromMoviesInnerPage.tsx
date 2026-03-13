import { Button, PlusIcon } from "@/components";
import { useOpenPopUp } from "@/hook/useOpenPopUp";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";
import QuoteForm from "@/components/Form/QuoteForm/QuoteForm";
import { MovieInnerTranslate } from "@/types/ MovieInnerTranslateType/type";

export default function AddNewQuoteFromMoviesInnerPage({typedT}: {typedT: (key: keyof MovieInnerTranslate) => string;}) {
  const { isPopUp, handlePopUp,} = useOpenPopUp();

  return (
    <>
    <div>
      <Button
      onClick={handlePopUp}
        type="button"
        icon={PlusIcon}
        text={typedT("addNewQuote")}
        className="bg-red flex items-center px-3 py-1.5 rounded-sm gap-2 text-white font-family-helvetica-geo hover:bg-red-400 duration-400 cursor-pointer"
      />
    </div>
    {isPopUp && (
      <InnerPagePopUpLayout onClose={handlePopUp} name="add quote">
        <QuoteForm onClose={handlePopUp}  />
      </InnerPagePopUpLayout>

    )}
    </>
  );
}
