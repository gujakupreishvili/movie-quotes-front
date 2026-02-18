import { Header } from "@/components";
import { getTranslations } from "@/helper/getTranslations";
import { useTokenFromQuery } from "@/hook/useTokenFromQuery";

export const getStaticProps = getTranslations(["header"]);
export default function NewsFeed() {
  useTokenFromQuery();
  return (
    <div>
      <Header />
      <p>News Feed</p>
    </div>
  );
}
