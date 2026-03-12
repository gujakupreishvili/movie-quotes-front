import echo from "@/lib/echo";
import { useEffect, useMemo } from "react";
import { useGetNotification } from "./Notification/useGetNotification";
import { GetNotificationProps } from "@/components/GetNotification/type";

export const useNotifications = (userId: number | undefined) => {
  const { data, refetch } = useGetNotification();

  const unreadCount = useMemo(() => {
    return (
      data?.data.notifications.filter(
        (notification: GetNotificationProps) => notification.read_at === null
      ).length ?? 0
    );
  }, [data]);

  useEffect(() => {
    if (!userId) return;

    const channel = echo.private(`notifications.${userId}`);

    channel.listen(".quote.liked", () => {
      refetch();
    });

    channel.listen(".quote.commented", () => {
      refetch();
    });

    return () => {
      echo.leave(`notifications.${userId}`);
    };
  }, [userId, refetch]);

  return { unreadCount };
};