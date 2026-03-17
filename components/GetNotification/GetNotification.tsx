import { useGetNotification } from "@/hook/Notification/useGetNotification";
import { GetNotificationProps } from "./type";
import { HearthFillIcon, QuoteIcon, MarkNotification } from "@/components";

export default function GetNotification() {
  const { data, timeAgo ,typedT } = useGetNotification();
  return (
    <div className="absolute  bg-black left-0 right-0 z-20 flex flex-col top-23 px-4 py-8 lg:w-[40%] lg:right-17.5 lg:left-auto lg:rounded-lg lg:top-21 ">
      <div className="flex items-center justify-between pb-4">
        <p className="text-white lg:text-3xl font-family-helvetica-geo font-medium">
          {typedT("notifications")}
        </p>
        <MarkNotification typedT = {typedT} />
      </div>
      <div className="flex flex-col gap-4 h-[72vh] overflow-y-auto ">
        {data?.data.notifications.map((res: GetNotificationProps) => (
          <div
            key={res.id}
            className="flex border border-gray800 rounded-sm gap-3 p-3 lg:justify-between"
          >
            <div className="flex gap-3">
              <div className="flex flex-col items-center gap-1.25">
                <img
                  src={res.user.avatar}
                  alt="avatar"
                  className={`w-15 h-15 rounded-4xl ${
                    res.read_at === null && "border-2 border-green"
                  }`}
                />
                {res.read_at === null && (
                  <p className="text-green lg:hidden">New</p>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-white text-lg font-family-helvetica-geo font-medium  ">
                  {res.user.name}
                </p>
                <div className="flex items-center gap-2">
                  {res.type === "like" ? <HearthFillIcon /> : <QuoteIcon />}
                  <p className="text-gray500 font-family-helvetica-geo text-sm lg:text-lg ">
                    {res.message}
                  </p>
                </div>
                <p className="text-gray300 text-sm lg:hidden">
                  {timeAgo(res.created_at)}
                </p>
              </div>
            </div>
            <div className="hidden lg:flex lg:flex-col gap-2">
              <p className="text-gray300 text-sm ">{timeAgo(res.created_at)}</p>
              {res.read_at === null && (
                <p className="text-green text-end">New</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
