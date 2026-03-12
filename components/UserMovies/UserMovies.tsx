import { useRouter } from "next/router";
import { MovieProps, UserMoviesProps } from "./type";
import { ROUTES } from "@/config/routesConfig";
import { QuoteIcon } from "@/components";

export default function UserMovies({data}: UserMoviesProps) {
  const router = useRouter();
  console.log(data,"dataaaaaaa")
  return (
    <div className="flex flex-wrap mt-10 gap-10 pb-10 ">
      {data?.data?.movies?.map((res: MovieProps) => (
        <div className="cursor-pointer flex flex-col w-full lg:w-[30.5%]" key={res.id} onClick={() => router.push(ROUTES.MOVIE_BY_ID(res.id))}>
          <img src={res.poster_url} alt={res.title} className="lg:w-80 w-full h-70 rounded-xl"/>
          <p className="text-white font-family-helvetica font-medium text-2xl pt-3">
            {res.title} <span className="text-lg">({res.release_year})</span>
          </p>
          <div className="flex items-center gap-4">
            <p className="text-xl font-family-helvetica-geo text-white font-medium">{res.quotes_count}</p>
            <QuoteIcon />
          </div>
        </div>
      ))}
    </div>
  );
}
