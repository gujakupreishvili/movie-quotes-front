import { BellIcon, GetNotification, Triangel } from "@/components";
import { BellProps } from "./type";
import { useState } from "react";

export default function Bell({ unreadCount }: BellProps) {
  const [isOpenNotification, setIsOpenNotification] = useState(false);
  return (
    <>
      <div className="relative">
        <div onClick={() => setIsOpenNotification(!isOpenNotification)} className="cursor-pointer">
          <BellIcon className="w-6 h-6 lg:w-8 lg:h-7" />
        </div>
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red400 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
        {isOpenNotification && (
          <div className="absolute top-8.5 -left-2 lg:-left-1 lg:top-12">
            <Triangel />
          </div>
        )}
      </div>
      {isOpenNotification && <GetNotification />}
    </>
  );
}
