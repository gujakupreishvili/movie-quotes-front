import { errorProps } from "./type";

export default function Error({message}: errorProps) {
  return (
    <p className="text-red300 font-family-helvetica font-normal text-xs mt-1">{message}</p>
  )
}
