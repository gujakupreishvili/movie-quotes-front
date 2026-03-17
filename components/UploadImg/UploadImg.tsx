import { Button, PhotoIcon } from "@/components";
import { useUploadImg } from "./useUploadImg";
import { uploadImgProps } from "./uploadImgType";
import { useTranslation } from "next-i18next";

export default function UploadImg({
  register,
  typedT,
  hasError,
  currentImage,
}: uploadImgProps) {
  const {
    preview,
    handleChange,
    inputRef,
    isDragging,
    handleDragOver,
    handleDragLeave,
    handleDrop,
  } = useUploadImg({
    register,
    currentImage,
  });
  const { t } = useTranslation("movies");

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`flex items-center border 
        ${isDragging ? "border-gray500 bg-darkPurple" : ""}
        ${currentImage ? "justify-start" : "justify-between"} 
        ${hasError ? "border-red300" : "border-gray600"} 
        pl-4 pr-2 lg:py-4 ${preview && "h-auto py-2"} h-17.5 lg:justify-start ${register  && "gap-5"}`}
    >
      <div className="flex items-center gap-3 w-[50%]">
        {preview ? (
          <img
            src={preview}
            alt="preview"
            className={`h-28 lg:h-30 w-full  rounded object-fill ${
              currentImage && "border-dashed border border-cream"
            }`}
          />
        ) : (
          <>
            <PhotoIcon />
            <p className="text-white lg:hidden">{typedT?.("uploadImg")}</p>
            <p className="text-white hidden lg:flex">{t("drag_and_drop")}</p>
          </>
        )}
      </div>
      <div className="flex items-center gap-2 lg:flex-col lg:items-center lg:justify-center">
        {currentImage && (
          <>
            <div className="hidden lg:flex flex-col items-center justify-center ml-5">
              <p className={`text-cream text-base font-family-helvetica-geo font-normal mb-4 mt-2 `}>{t("replace_photo")}</p>
              <div className="flex  items-center justify-center gap-2">
                <PhotoIcon />
                <p className="text-white">{t("drag_and_drop")}</p>
              </div>
            </div>
          </>
        )}
        <div className="flex flex-col ml-5 lg:ml-0">
          <p className={`flex lg:hidden text-cream ${currentImage ? "flex" : "hidden"} `}>{t("replace_photo")}</p>
          <Button
            type="button"
            text={typedT?.("chooseFile")}
            onClick={() => inputRef.current?.click()}
            className={`bg-[#9747FF66] px-3 py-1 lg:h-10 h-8 rounded-xs text-white my-4 lg:my-0 `}
          />
        </div>
      </div>
      <input
        {...register}
        ref={(e) => {
          register?.ref(e);
          inputRef.current = e;
        }}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </div>
  );
}
