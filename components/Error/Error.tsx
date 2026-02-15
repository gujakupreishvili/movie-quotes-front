import { errorProps } from "./type";

export default function Error({message}: errorProps) {
  return (
    <p className="text-red500 text-xs mt-1">{message}</p>
  )
}
