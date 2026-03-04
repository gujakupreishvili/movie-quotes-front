export type QuoteBothLocales = {
  id: number;
  quote: string;
  quote_en: string;
  quote_ka: string;
  movie_id: number;
  image: string;
  likes_count: number;
  is_liked:boolean
  comments_count: number;
  comments: [];
  author: {
    name: string;
    avatar: string;
  };
};
export type GetQuoteProps =  {
  id: number;
}