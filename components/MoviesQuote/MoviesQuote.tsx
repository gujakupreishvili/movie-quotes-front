import { CommentIcon, DotsIcon, Button, QuoteOptions, Like } from "@/components";
import { MoviesQuoteProps } from "./type";
import { useState } from "react";
import AddNewQuoteFromMoviesInnerPage from "@/components/AddNewQuoteFromMoviesInnerPage/AddNewQuoteFromMoviesInnerPage";

export default function MoviesQuote({ data, typedT }: MoviesQuoteProps) {
  const [isOpen, setIsOpen] = useState<number | null>(null);
  return (
    <div className="flex flex-col gap-6 lg:w-[60%] lg:pl-9 ">
      <div className="flex flex-col px-9 lg:px-0 lg:flex-row lg:items-center lg:mt-7 lg:mb-3 mb-5 ">
        <h2 className="text-white font-family-helvetica-geo font-medium text-2xl lg:hidden">
          {typedT("addQuote")}
        </h2>
        <h2 className="text-white font-family-helvetica-geo font-medium text-2xl hidden lg:flex">
          {typedT("quote")}
        </h2>
        <p className="text-white font-family-helvetica-geo font-medium text-base lg:pt-1 lg:pl-1">
          ({typedT("total")} {data?.length})
        </p>
        <div className=" hidden lg:flex w-px h-5 bg-gray600 mt-1 mx-3"></div>
        <div className="hidden lg:flex">
          <AddNewQuoteFromMoviesInnerPage typedT={typedT} />
        </div>
      </div>

      <div className="h-[60vh] flex flex-col gap-6 overflow-y-auto  mb-10 ">
        {data?.map((quote) => (
          <>
            <div key={quote.id} className="w-full bg-slate py-5 relative ">
              <div className="flex flex-col px-9 lg:px-6 lg:flex-row lg:w-full lg:items-center lg:gap-7 ">
                <div className="w-full h-35 overflow-hidden lg:w-50 lg:h-30 ">
                  <img
                    src={quote.image}
                    alt="quote img"
                    className="w-full h-full object-cover "
                  />
                </div>
                <p className="text-gray500 font-family-helvetica pt-5 lg:pt-0">
                {`"${quote.quote}"`}
                </p>
              </div>
              <div className="px-9 lg:px-6 py-5">
                <hr className="bg-gray-600 w-full h-0.5 border-none" />
              </div>
              <div className="flex items-center gap-4 px-9 justify-between">
                <div className=" flex items-center gap-3">
                  <div className="flex items-center gap-3">
                    <p className="text-white">{quote.comments_count}</p>
                    <CommentIcon />
                  </div>
                  <Like
                    quoteId={quote.id}
                    likesCount={quote.likes_count}
                    isLiked={quote.is_liked}
                  />
                </div>
                <div className="lg:hidden relative">
                  <div
                    onClick={() =>
                      setIsOpen(isOpen === quote.id ? null : quote.id)
                    }
                  >
                    <DotsIcon />
                  </div>
                  {isOpen === quote.id && (
                    <div
                      className="flex lg:hidden absolute -top-44 -right-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <QuoteOptions
                        quoteId={quote.id}
                        onClose={() => setIsOpen(null)}
                        typedT={typedT}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute hidden lg:flex right-6 top-6 ">
                <Button
                  type="button"
                  icon={DotsIcon}
                  onClick={() =>
                    setIsOpen(isOpen === quote.id ? null : quote.id)
                  }
                />
              </div>
              {isOpen === quote.id && (
                <div className="hidden lg:flex absolute  top-9 right-2 z-50">
                  <QuoteOptions
                    quoteId={quote.id}
                    onClose={() => setIsOpen(null)}
                    typedT={typedT}
                  />
                </div>
              )}
            </div>
          </>
        ))}
      </div>
    </div>
  );
}
