import { useGetMovieById } from "@/hook/Movieshook/useGetMovieById";
import { Genre } from "./type";
import {
  Button,
  EditIcon,
  MoviesQoute,
  PlusIcon,
  RemoveMovieIcon,
  UpdateMovieIcon,
} from "@/components";

export default function MoviesInnerInfo() {
  const { data } = useGetMovieById();

  return (
    <div className="flex flex-col  w-full">
      <div className="flex flex-col w-full gap-6 lg:flex-row px-9">
        <img
          src={data?.data?.movie.poster_url}
          alt="movie img"
          className="w-full lg:w-[60%] rounded-xl"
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
              <UpdateMovieIcon />
              <div className="w-px h-4 bg-gray600"></div>
              <RemoveMovieIcon />
            </div>
          </div>
          <div className="flex flex-wrap">
            {data?.data.movie.genres.map((genre: Genre) => (
              <p key={genre.id} className="bg-gray600 text-white px-2 py-1 rounded-sm">
                {genre.name}
              </p>
            ))}
          </div>
          <p className="text-lg font-family-helvetica-geo font-bold text-gray500">
            Directro:{" "}
            <span className="text-white font-family-helvetica-geo font-medium">
              {data?.data.movie.director}
            </span>
          </p>
          <p className="text-lg font-family-helvetica-geo text-gray500 font-normal">
            {data?.data.movie.description}
          </p>
          <div className="flex items-center justify-between lg:hidden">
            <Button
              type="button"
              icon={PlusIcon}
              text="Add qoute"
              className="bg-red flex items-center px-3 py-1.5 rounded-sm gap-2 text-white font-family-helvetica-geo"
            />
            <div className="flex items-center gap-3 bg-darkPurple px-4 py-2 rounded-sm">
              <UpdateMovieIcon />
              <div className="w-px h-4 bg-gray600"></div>
              <RemoveMovieIcon />
            </div>
          </div>
          <hr className="bg-gray-600 w-full h-0.5 mb-10 lg:hidden" />
        </div>
      </div>
      <MoviesQoute data={data?.data.movie.quotes}  />
    </div>
  );
}
