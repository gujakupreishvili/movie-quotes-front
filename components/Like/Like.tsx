import { HearthFillIcon, HeartIcon } from "@/components";
import { useLikeQuote } from "@/hook/NewsFeedhook/useLikeQuote";
import { LikeProps } from "./type";


export default function Like({ quoteId, likesCount, isLiked }: LikeProps) {
  const { likeQuote } = useLikeQuote(quoteId);

  return (
    <div onClick={() => likeQuote()} className="flex items-center gap-3 ">
      <p className="text-white">{likesCount}</p>
      {isLiked ? <HearthFillIcon /> : <HeartIcon />}
    </div>
  );
}
