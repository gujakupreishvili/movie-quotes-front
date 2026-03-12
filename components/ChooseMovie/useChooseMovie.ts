import { useGetAllMovies } from "@/hook/Movieshook/useGetAllMovies";
import { useState } from "react";
import { MovieProps } from "@/components/UserMovies/type";
import { ChooseMovieProps } from "./type";

export const useChooseMovie = ({register}:ChooseMovieProps) => {
  const [openMovie, setOpenMovie] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<MovieProps | null>(
    null
  );

  const { data } = useGetAllMovies();
  const toggleOpenMovie = () => {
    setOpenMovie((prev) => !prev);
  };

  const handleSelectMovie = (movie: MovieProps) => {
    setSelectedMovie(movie);
      register.onChange({
        target: { name: register.name, value: movie.id },
      });
    setOpenMovie(false);
  };

  return {
    openMovie,
    toggleOpenMovie,
    data,
    selectedMovie,
    handleSelectMovie,
  };
};
