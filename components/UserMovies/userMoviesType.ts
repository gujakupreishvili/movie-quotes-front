export type userMovieProps = {
  title: string;
  release_year: number;
  poster_url: string;
  id:number
};

export type UserMoviesProps = {
  data: {
    data: {
      success: string;
      movies: userMovieProps[];
    };
  }| undefined;
};