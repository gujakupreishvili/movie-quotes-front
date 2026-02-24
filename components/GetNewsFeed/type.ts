export type Author = {
  name: string;
  avatar: string;
};

export type Comment = {
  id: number;
  content: string;
  user: Author;  
};

export type QuoteProps = {
  id: number;
  quote: string;
  image: string;
  movie_id: number;
  likes_count: number;
  comments_count: number;
  author: Author;
  comments: Comment[];
  movie_title: string;
  release_year: number; 
};