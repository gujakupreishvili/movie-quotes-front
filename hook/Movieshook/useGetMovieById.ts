import { GETMOVIEBYID_SHOW_QUERY_KEY } from "@/config/queryKeyConfig";
import { getMovieById } from "@/services/getMovieById";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/router"

export const useGetMovieById = () => {
  const route = useRouter();
  const { id } = route.query;
  console.log("ID:", id)
  const {data} = useQuery({
    queryKey: [GETMOVIEBYID_SHOW_QUERY_KEY, id],
    queryFn: () => getMovieById(Number(id), route.locale ?? "en"),
    enabled: !!id 
  })

  return{
    data
  }
}