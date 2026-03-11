import echo from "@/lib/echo";
import { useCallback, useEffect, useRef, useState } from "react";
import { useGetNotification } from "./Notification/useGetNotification";
import { GetNotificationProps } from "@/components/GetNotification/type";

export const useNotifications = (userId: number | undefined) => {
  const { data } = useGetNotification();
  
  const findUnreadCount = data?.data.notifications.filter(
    (res: GetNotificationProps) => res.read_at === null
  ).length ?? 0;

  const [unreadCount, setUnreadCount] = useState(findUnreadCount);
  

  const extraCount = useRef(0);
  const prevServerCount = useRef(findUnreadCount);

// how fixed this ESLint Error 
  // const syncWithServer = useCallback(() => {
  //   if (prevServerCount.current !== findUnreadCount) {
  //     prevServerCount.current = findUnreadCount;
  //     extraCount.current = 0;
  //     setUnreadCount(findUnreadCount);
  //   }
  // }, [findUnreadCount]);

  useEffect(() => {
    if (prevServerCount.current !== findUnreadCount) {
      prevServerCount.current = findUnreadCount;
      extraCount.current = 0;
      setUnreadCount(findUnreadCount);
    }
  }, [findUnreadCount]);

  useEffect(() => {
    if (!userId) return;

    echo
      .private(`notifications.${userId}`)
      .listen(".quote.liked", () => {
        extraCount.current += 1;
        setUnreadCount(prevServerCount.current + extraCount.current);
      })
      .listen(".quote.commented", () => {
        extraCount.current += 1;
        setUnreadCount(prevServerCount.current + extraCount.current);
      });

    return () => {
      echo.leaveChannel(`private-notifications.${userId}`);
    };
  }, [userId]);

  return { unreadCount };
};