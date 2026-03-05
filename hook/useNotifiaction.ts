import echo from '@/lib/echo';
import { useEffect, useState } from 'react';
export const useNotifications = (userId: number | undefined) => {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
      if (!userId) return;
      
      echo.private(`notifications.${userId}`)
          .listen('.quote.liked', (data: NotificationData) => {
              setUnreadCount(prev => prev + 1);
          })
          .listen('.quote.commented', (data: NotificationData) => {
              setUnreadCount(prev => prev + 1);
          });

      return () => {
          echo.leaveChannel(`private-notifications.${userId}`);
      };
  }, [userId]);

  return { unreadCount };
};