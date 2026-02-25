import { ArrwoDown, MoviesIcon } from "@/components";
import { useChooseMovie } from "./useChooseMovie";
import { userMovieProps } from "@/components/UserMovies/userMoviesType";
import { ChooseMovieProps } from "./type";
import { TSQuoteSchema } from "../Form/QuoteForm/type";


export default function ChooseMovie({ register }: ChooseMovieProps) {
  const { openMovie, toggleOpenMovie, data, selectedMovie, handleSelectMovie } =useChooseMovie({register})
  console.log(selectedMovie?.id)
  return (
    <div className="flex flex-col">
      <div
        onClick={toggleOpenMovie}
        className="relative flex items-center bg-black w-full h-21.5 rounded-sm px-4 justify-between"
      >
        <div className="flex items-center gap-4">
          <MoviesIcon className="text-white w-6 h-6" />
          <p className="text-white">
            {selectedMovie ? selectedMovie.title : "ChooseMovie"}
          </p>
        </div>
        <ArrwoDown
          className={`${
            openMovie ? "rotate-180 " : "rotate-0 "
          } text-white w-6 h-6 duration-350 transform-fill`}
        />
      </div>
      {openMovie && (
        <div className=" bg-black w-full h-24 overflow-y-auto top-18 px-4  ">
          {data?.data?.movies.map((movie: userMovieProps) => (
            <div key={movie.id} onClick={() => handleSelectMovie(movie)}>
              <p className="text-white pb-3 cursor-pointer hover:text-gray-300">
                {movie.title}
              </p>
              <hr className="h-px text-gray-600 w-full py-2" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
