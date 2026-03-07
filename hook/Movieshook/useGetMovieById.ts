import { Movie } from "@/components/MoviesInnerInfo/type";
import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getMovieById } from "@/services/getMovieById";
import { useQuery } from "@tanstack/react-query";
import { AxiosResponse } from "axios";
import { useRouter } from "next/router"

export const useGetMovieById = () => {
  const route = useRouter();
  const { id } = route.query;
  const {data} = useQuery<AxiosResponse<{ movie: Movie }>>({
    queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY, id, route.locale],
    queryFn: () => getMovieById(Number(id), route.locale ?? "en"),
    enabled: !!id 
  })

  return{
    data
  }
}