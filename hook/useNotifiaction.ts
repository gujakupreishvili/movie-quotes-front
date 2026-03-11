import echo from "@/lib/echo";
import { useEffect, useState } from "react";
import { useGetNotification } from "./Notification/useGetNotification";
import { GetNotificationProps } from "@/components/GetNotification/type";
export const useNotifications = (userId: number | undefined) => {
  const { data } = useGetNotification();
  const findUnreadCount = data?.data.notifications.filter(
    (res: GetNotificationProps) => res.read_at === null
  ).length;
  const [unreadCount, setUnreadCount] = useState(findUnreadCount);

  useEffect(() => {
    if (!userId) return;

    echo
      .private(`notifications.${userId}`)
      .listen(".quote.liked", (data: NotificationData) => {
        setUnreadCount(findUnreadCount + 1);
      })
      .listen(".quote.commented", (data: NotificationData) => {
        setUnreadCount(findUnreadCount + 1);
      });

    return () => {
      echo.leaveChannel(`private-notifications.${userId}`);
    };
  }, [userId]);

  return { unreadCount };
};
