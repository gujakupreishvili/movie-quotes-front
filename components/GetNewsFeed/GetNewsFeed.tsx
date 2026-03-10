import { useGetNewsFeed } from "@/hook/NewsFeedhook/useGetNewsFeed";
import { Comment, QuoteProps } from "./type";
import { CommentIcon, Like, QuoteComment} from "@/components";


export default function GetNewsFeed({ search }: { search: string }) {
  const { data } = useGetNewsFeed(search);
  
  return (
    <div className="flex flex-col gap-10 py-5 lg:w-[85%]">
      {data?.data?.quotes?.map((res: QuoteProps) => (
        <div
          key={res.id}
          className="bg-slate w-full px-4 py-5 flex flex-col rounded-xl "
        >
          <div className="flex items-center gap-3">
            <img
              src={res.author.avatar}
              alt="avatar"
              className="w-10 h-10 rounded-3xl"
              referrerPolicy="no-referrer"
            />
            
            <p className="text-white lg:text-xl text-base font-family-helvetica">
              {res.author.name}
            </p>
          </div>
          <div className="flex items-center gap-2">
          <h3 className="text-white py-3 font-family-helvetica font-normal">
            {" "}
            “{res.quote}“
          </h3>
          <p className="text-cream font-family-helvetica text-base">{res.movie_title}</p>
          <p className="text-white font-family-helvetica text-base">({res.release_year})</p>
          </div>
          <img src={res.image} alt="" className="rounded-xl h-50 object-cover lg:h-115 max-w-222.5" />
          <div className="flex items-center gap-5 mt-4">
            <div className="flex items-center gap-3">
              <p className="text-white">{res.comments_count}</p>
              <CommentIcon />
            </div>
            <Like quoteId={res.id} likesCount={res.likes_count} isLiked={res.is_liked} />
          </div>
          <hr className="h-px w-full text-gray600 my-3" />
          <div className="h-50 overflow-y-auto">
            {res.comments?.map((comment: Comment) => (
              <div key={comment.id}>
                <div className="flex items-center gap-3">
                  <img
                    src={comment.user.avatar}
                    alt="avatar"
                    className="w-10 h-10 rounded-3xl"
                  />
                  <p className="text-white">{comment.user.name}</p>
                </div>
                <p className="text-white pt-3">{comment.content}</p>
                <hr className="h-px w-full text-gray600 my-3" />
              </div>
            ))}
          </div>
            <QuoteComment id = {res.id}  />
        </div>
      ))}
    </div>
  );
}
