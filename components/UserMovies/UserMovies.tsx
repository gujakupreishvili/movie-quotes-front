import { userMovieProps, UserMoviesProps } from "./userMoviesType";

export default function UserMovies({data}: UserMoviesProps) {
  console.log(data,"დატააა")
  return (
    <div className="flex flex-wrap mt-10">
      {data?.data?.movies?.map((res: userMovieProps) => (
        <div className="cursor-pointer flex flex-col w-full">
          <img src={res.poster_url} alt={res.title} className="lg:w-80 w-full h-70 rounded-xl"/>
          <p className="text-white font-family-helvetica font-medium text-2xl pt-3">
            {res.title} (<span>{res.release_year}</span>)
          </p>
        </div>
      ))}
    </div>
  );
}
