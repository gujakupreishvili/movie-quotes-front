import { useGetAllMovies } from "@/hook/useGetAllMovies";
import { userMovieProps } from "./userMoviesType";
import Image from "next/image";

export default function UserMovies() {
  const { data } = useGetAllMovies();
  console.log(data?.data?.movies, "data");
  return (
    <div className="flex flex-wrap mt-10">
      {data?.data?.movies.map((res: userMovieProps) => (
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
