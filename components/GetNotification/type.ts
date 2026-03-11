export type GetNotificationProps = {
  id: string;
  type: string;
  message: string;
  quote_id: number;
  read_at:null|Date
  user: {
    id: number;
    name: string;
    avatar: string;
  };
  created_at: string
};
