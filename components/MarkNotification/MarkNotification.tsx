import { useMarkNotification } from "@/hook/Notification/useMarkNotification"
import { headerTranslateType } from "@/types/HeaderTranslateType/headerTranstaletType"

export default function MarkNotification({typedT}: {typedT: (key: keyof headerTranslateType) => string}) {
  const {markLike} = useMarkNotification()
  return (
    <p onClick={() =>markLike()}
    className="text-white lg:text-lg font-family-helvetica-geo underline font-light cursor-pointer">{typedT("markAsRead")}</p>
  )
}
