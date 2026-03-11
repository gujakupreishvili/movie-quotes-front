type NotificationData = {
  userId: number;
  data: {
      message: string;
      quote_id: number;
      user: {
          name: string;
          avatar: string;
      };
  };
};