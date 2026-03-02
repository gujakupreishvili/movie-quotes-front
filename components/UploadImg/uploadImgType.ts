import { UseFormRegisterReturn } from "react-hook-form";

export type uploadImgProps = {
  register?: UseFormRegisterReturn;
  typedT?: (key: "uploadImg" | "chooseFile") => string;
  hasError?: boolean;
  currentImage?: string;
};
