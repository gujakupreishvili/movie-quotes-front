
export type Genre = {
  id: number;
  name: string;
}

export type Quote = {
  id: number;
  quote: string;
  image: string;
  likes_count: number;
  comments_count: number;
}
export type Movie = {
  id: number;
  title: string;
  description: string;
  director: string;
  release_year: number;
  poster_url: string;
  genres: Genre[];
  quotes: Quote[];
}