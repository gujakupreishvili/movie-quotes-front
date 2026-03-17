import { useGetMovieById } from "@/hook/Movieshook/useGetMovieById";
import { Genre } from "../MoviesInnerInfo/type";

export default function MovieForQuote() {
  const { data } = useGetMovieById();
  return (
    <div className="flex bg-black lg:bg-transparent w-full px-2 lg:px-0 py-3 rounded-sm gap-3">
      <img
        src={data?.data?.movie.poster_url}
        alt="movie img"
        className="w-32 lg:w-70 lg:h-39.5 rounded-xl"
      />
      <div className="flex flex-col justify-between lg:justify-center lg:gap-4">
        <h1 className="text-cream flex font-family-helvetica-geo text-base font-medium lg:text-xl">
          {data?.data.movie.title}{" "}
          <span className="text-cream">({data?.data.movie.release_year})</span>
        </h1>
        <div className="flex flex-col gap-2 lg:gap-4 lg:flex-col-reverse">
          <p className="text-base font-family-helvetica-geo font-bold text-gray500 lg:text-base">
            Directro:{" "}
            <span className="text-white font-family-helvetica-geo font-medium">
              {data?.data.movie.director}
            </span>
          </p>
          <div className="flex flex-wrap gap-3">
            {data?.data.movie.genres.map((genre: Genre) => (
              <p key={genre.id} className="bg-gray600 text-white px-2 py-0.5 rounded-sm text-[12px] lg:text-base ">
                {genre.name}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
