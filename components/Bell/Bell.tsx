import { BellIcon } from "@/components";
import { BellProps } from "./type";

export default function Bell({ unreadCount }: BellProps) {
  return (
    <div className="relative">
      <BellIcon className="w-6 h-6 lg:w-8 lg:h-7" />
      {unreadCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
          {unreadCount}
        </span>
      )}
    </div>
  );
}
