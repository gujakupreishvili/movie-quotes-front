import { Button, CloseIcon, QuoteEditIcon } from "@/components";
import { useClosePopUp } from "@/hook/useClosePopUp";
import { InnerPagePopUpLayoutProps } from "./type";

export default function InnerPagePopUpLayout({
  children,
  name,
  onClose,
  removeIcon,
  edit,
  quoteId,
  onEditOpen,
}: InnerPagePopUpLayoutProps) {
  const { handleBackdropClick, modalRef } = useClosePopUp(onClose);
  return (
    <div
      onClick={handleBackdropClick}
      className="fixed h-full bg-veryDark backdrop-blur-xs z-50 top-0 bottom-0 right-0 left-0 flex items-start justify-center"
    >
      <div
        ref={modalRef}
        className="bg-slate flex flex-col lg:rounded-xl w-full max-w-170"
      >
        <div className="flex relative w-full items-center justify-center py-7 lg:py-4 border-b border-gray600">
          <div className="absolute left-4 flex items-center gap-2">
            {edit && (
              <QuoteEditIcon quoteId={quoteId} onEditOpen={onEditOpen} />
            )}
            {edit && removeIcon && <div className="h-4 w-px bg-gray600"></div>}
            {removeIcon && (
              <div className="flex items-center">
                <Button type="button" icon={removeIcon} />
                {!edit && (
                  <p className="hidden lg:flex text-gray600 font-family-helvetica-geo">
                    Delete
                  </p>
                )}
              </div>
            )}
          </div>
          <p className="text-white font-family-helvetica font-medium text-5 lg:text-6">
            {name}
          </p>
          <Button
            type="button"
            icon={CloseIcon}
            onClick={onClose}
            className="absolute right-7"
          />
        </div>
        {/* this will change with user info */}
        <div className="flex items-center gap-4 px-4 my-7">
          <div className="bg-white w-10 h-10 rounded-4xl">img</div>
          <h3 className="text-white">Kaci vinme</h3>
        </div>
        {children}
      </div>
    </div>
  );
}
