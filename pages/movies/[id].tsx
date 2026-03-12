import MoviesInnerInfo from "@/components/MoviesInnerInfo/MoviesInnerInfo";
import { getTranslations } from "@/helper/getTranslations";

import InnerPageLayout from "@/layout/innerPageLayout/InnerPageLayout";

export const getServerSideProps = getTranslations([
  "header",
  "sidebar",
  "movies",
  "movieInner"
]);
export default function MoviePage() {
  return (
    <InnerPageLayout>
      <MoviesInnerInfo />
    </InnerPageLayout>
  );
}
