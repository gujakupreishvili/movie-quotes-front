export type MovieProps = {
  title: string;
  release_year: number;
  poster_url: string;
  id:number
  quotes_count: number
};

export type UserMoviesProps = {
  data: {
    data: {
      success: string;
      movies: MovieProps[];
    };
  }| undefined;
};