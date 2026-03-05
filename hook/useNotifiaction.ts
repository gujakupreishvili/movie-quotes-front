import echo from "@/lib/echo";
import { useEffect, useRef, useState } from "react";
import { useGetNotification } from "./Notification/useGetNotification";
import { GetNotificationProps } from "@/components/GetNotification/type";

export const useNotifications = (userId: number | undefined) => {
  const { data } = useGetNotification();
  
  const findUnreadCount = data?.data.notifications.filter(
    (res: GetNotificationProps) => res.read_at === null
  ).length ?? 0;

  const [unreadCount, setUnreadCount] = useState(findUnreadCount);
  

  const ExtraCount = useRef(0);
  const prevServerCount = useRef(findUnreadCount);

  useEffect(() => {
    if (prevServerCount.current !== findUnreadCount) {
      prevServerCount.current = findUnreadCount;
      ExtraCount.current = 0;
      setUnreadCount(findUnreadCount);
    }
  }, [findUnreadCount]);

  useEffect(() => {
    if (!userId) return;

    echo
      .private(`notifications.${userId}`)
      .listen(".quote.liked", () => {
        ExtraCount.current += 1;
        setUnreadCount(prevServerCount.current + ExtraCount.current);
      })
      .listen(".quote.commented", () => {
        ExtraCount.current += 1;
        setUnreadCount(prevServerCount.current + ExtraCount.current);
      });

    return () => {
      echo.leaveChannel(`private-notifications.${userId}`);
    };
  }, [userId]);

  return { unreadCount };
};