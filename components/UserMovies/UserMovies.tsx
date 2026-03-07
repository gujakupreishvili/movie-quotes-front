import { useRouter } from "next/router";
import { MovieProps, UserMoviesProps } from "./type";
import { ROUTES } from "@/config/routesConfig";

export default function UserMovies({data}: UserMoviesProps) {
  const router = useRouter();
  return (
    <div className="flex flex-wrap mt-10">
      {data?.data?.movies?.map((res: MovieProps) => (
        <div className="cursor-pointer flex flex-col w-full" key={res.id} onClick={() => router.push(ROUTES.MOVIE_BY_ID(res.id))}>
          <img src={res.poster_url} alt={res.title} className="lg:w-80 w-full h-70 rounded-xl"/>
          <p className="text-white font-family-helvetica font-medium text-2xl pt-3">
            {res.title} (<span>{res.release_year}</span>)
          </p>
        </div>
      ))}
    </div>
  );
}
