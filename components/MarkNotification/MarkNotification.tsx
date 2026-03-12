import { useMarkNotification } from "@/hook/Notification/useMarkNotification"

export default function MarkNotification() {
  const {markLike} = useMarkNotification()
  return (
    <p onClick={() =>markLike()}
    className="text-white lg:text-lg font-family-helvetica-geo underline font-light cursor-pointer">Mark as all read</p>
  )
}
