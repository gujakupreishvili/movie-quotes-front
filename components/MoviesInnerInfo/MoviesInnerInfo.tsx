import { useGetMovieById } from "@/hook/Movieshook/useGetMovieById";
import { Genre } from "./type";
import {
  AddNewQuoteFromMoviesInnerPage,
  MoviesQoute,
  RemoveMovieIcon,
  UpdateMovieIcon,
} from "@/components";
import { ClipLoader } from "react-spinners";

export default function MoviesInnerInfo() {
  const { data, typedT, isLoading } = useGetMovieById();

  if (isLoading) return  (
    <div className="flex items-center justify-center h-screen w-full">
    <ClipLoader color="#E31221" size={50} />
  </div>
  );
  
  return (
    <div className="flex flex-col  w-full">
      <div className="flex flex-col w-full gap-6 lg:flex-row px-9">
        <img
          src={data?.data?.movie.poster_url}
          alt="movie img"
          className="w-full lg:w-[60%] lg:h-110 h-75 rounded-xl object-fill "
        />
        <div className="flex flex-col gap-6 lg:w-[35%]">
          <div className="flex w-full justify-between items-center">
            <h1 className="text-cream flex font-family-helvetica-geo text-2xl font-medium">
              {data?.data.movie.title}{" "}
              <span className="text-cream">
                ({data?.data.movie.release_year})
              </span>
            </h1>
            <div className="hidden lg:flex items-center gap-3 bg-darkPurple px-4 py-2 rounded-sm">
              <UpdateMovieIcon  typedT={typedT} />
              <div className="w-px h-4 bg-gray600"></div>
              <RemoveMovieIcon />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            {data?.data.movie.genres.map((genre: Genre) => (
              <p key={genre.id} className="bg-gray600 text-white px-2 py-1 rounded-sm">
                {genre.name}
              </p>
            ))}
          </div>
          <p className="text-lg font-family-helvetica-geo font-bold text-gray500">
            {typedT("director")}:{" "}
            <span className="text-white font-family-helvetica-geo font-medium">
              {data?.data.movie.director}
            </span>
          </p>
          <p className="text-lg font-family-helvetica-geo text-gray500 font-normal">
            {data?.data.movie.description}
          </p>
          <div className="flex items-center justify-between lg:hidden">
           <AddNewQuoteFromMoviesInnerPage typedT={typedT} />
            <div className="flex items-center gap-3 bg-darkPurple px-4 py-2 rounded-sm">
              <UpdateMovieIcon typedT={typedT} />
              <div className="w-px h-4 bg-gray600"></div>
              <RemoveMovieIcon />
            </div>
          </div>
          <hr className="bg-gray-600 w-full h-0.5 mb-10 lg:hidden" />
        </div>
      </div>
      <MoviesQoute data={data?.data.movie.quotes} typedT={typedT}  />
    </div>
  );
}
