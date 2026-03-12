import { Button, EditIcon, TrashIcon } from "@/components";
import InnerPagePopUpLayout from "@/layout/innerPagePopUpLayout/InnerPagePopUpLayout";
import { useCheckQuoteEdit } from "./usecheckQuoteEdit";
import { QuoteEditIconProps } from "./type";

export default function QuoteEditIcon({
  quoteId,
  onEditOpen,
}: QuoteEditIconProps) {
  const { isEditOpen, handleClose, handleOpen } = useCheckQuoteEdit({
    onEditOpen,
  });
  return (
    <>
      <Button type="button" icon={EditIcon} onClick={handleOpen} />
      {isEditOpen && (
        <InnerPagePopUpLayout
          onClose={handleClose}
          removeSlot={<TrashIcon />} 
          quoteId={quoteId}
        >
          <div>
            <h1 className="text-white">Edit modal</h1>
          </div>
        </InnerPagePopUpLayout>
      )}
    </>
  );
}
