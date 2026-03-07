import { SearchMoviesQuotes, WriteNewQuote } from "@/components";
import GetNewsFeed from "@/components/GetNewsFeed/GetNewsFeed";
import { getTranslations } from "@/helper/getTranslations";
import { useTokenFromQuery } from "@/hook/useTokenFromQuery";
import InnerPageLayout from "@/layout/innerPageLayout/InnerPageLayout";
import { useState } from "react";

export const getStaticProps = getTranslations([
  "header",
  "sidebar",
  "createQuote",
]);
export default function NewsFeed() {
  useTokenFromQuery();
  const [search, setSearch] = useState('');
  return (
    <InnerPageLayout>
    <div className="flex flex-col w-full max-w-235">
      <div className="lg:w-[85%] max-w-222.5 flex items-center gap-5">
        <WriteNewQuote />
        <SearchMoviesQuotes setSearch={setSearch} />
      </div>
      <GetNewsFeed search={search} />
    </div>
  </InnerPageLayout>
  );
}
