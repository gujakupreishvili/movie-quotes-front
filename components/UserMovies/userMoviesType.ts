export type userMovieProps = {
  title: string;
  release_year: number;
  poster_url: string;
};

export type UserMoviesProps = {
  data: {
    data: {
      success: string;
      movies: userMovieProps[];
    };
  }| undefined;
};