import { Button, PlusIcon } from "@/components";
import { useOpenPopUp } from "@/hook/useOpenPopUp";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";
import QuoteForm from "../Form/QuoteForm/QuoteForm";

export default function AddNewQuoteFromMoviesInnerPage() {
  const { isPopUp, handlePopUp } = useOpenPopUp();
  return (
    <>
    <div>
      <Button
      onClick={handlePopUp}
        type="button"
        icon={PlusIcon}
        text="Add qoute"
        className="bg-red flex items-center px-3 py-1.5 rounded-sm gap-2 text-white font-family-helvetica-geo"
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
