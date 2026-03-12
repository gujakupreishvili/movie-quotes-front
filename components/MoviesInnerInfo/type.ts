
export type Genre = {
  id: number;
  name: string;
}


export type Quote = {
  id: number;
  quote: string;
  image: string;
  likes_count: number;
  is_liked: boolean;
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

export type MovieBothLocales = {
  id: number;
  title: string;
  title_ka: string;
  description: string;
  description_ka: string;
  director: string;
  director_ka: string;
  release_year: number;
  poster_url: string;
  genres: Genre[];
  quotes: Quote[];
}