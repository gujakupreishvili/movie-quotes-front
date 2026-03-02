import { useGetQuoteById } from "@/hook/NewsFeedhook/useGetQuoteById"


interface GetQuoteProps {
  id: number;
}
export default function GetQoute({ id }: GetQuoteProps) {
  const {data} = useGetQuoteById(id)
  console.log(data, "dataaa")
  return (
    <div>
      
    </div>
  )
}
