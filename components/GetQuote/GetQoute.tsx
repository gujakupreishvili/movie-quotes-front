import { useGetQuoteById } from "@/hook/NewsFeedhook/useGetQuoteById";
import { CommentIcon, HeartIcon } from "@/components";
import { Comment } from "@/components/GetNewsFeed/type";
import { GetQuoteProps } from "./type";

export default function GetQoute({ id }: GetQuoteProps) {
  const { data } = useGetQuoteById(id);

  return (
    <div className="flex flex-col px-4 gap-4 h-[80vh] overflow-y-auto">
      <div className="flex items-start justify-between border border-gray600 px-2 py-1 h-14 rounded-xs">
        <h1 className="text-white">{data?.quote_en}</h1>
        <p className="text-gray600">Eng</p>
      </div>
      <div className="flex items-start justify-between border border-gray600 px-2 py-1 h-14 rounded-xs">
        <h1 className="text-white">{data?.quote_ka}</h1>
        <p className="text-gray600">ქარ</p>
      </div>
      <div className="w-full h-70 rounded-xs">
        <img
          src={data?.image}
          className="object-cover w-full h-full rounded-sm"
        />
      </div>
      <div className=" flex items-center gap-5">
        <div className="flex items-center gap-3">
          <p className="text-white">{data?.comments?.length}</p>
          <CommentIcon />
        </div>
        <div className="flex items-center gap-3">
          <p className="text-white">{data?.likes_count}</p>
          <HeartIcon />
        </div>
      </div>
      <hr className="bg-gray-600 w-full h-0.5 border-none" />
      <div className="h-100">
        {data?.comments?.map((comment: Comment) => (
          <div key={comment?.id}>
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
      <div className="flex  gap-3 mb-10">
        <div className="h-10 w-10 rounded-3xl bg-white">img</div>
        <input
          type="text"
          placeholder="Write a comment"
          className="bg-gray800 w-full outline-none rounded-sm px-3 text-white font-family-helvetica"
        />
      </div>
    </div>
  );
}
