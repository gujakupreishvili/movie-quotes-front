
import { getTranslations } from "@/helper/getTranslations";
import { useTokenFromQuery } from "@/hook/useTokenFromQuery";
import InnderPageLayout from "@/layout/innerPageLayout/InnderPageLayout";

export const getStaticProps = getTranslations(["header", "sidebar"]);
export default function NewsFeed() {
  useTokenFromQuery();
  return (
   <InnderPageLayout>
    <div>
      <h1>I will add news Feed</h1>
    </div>
   </InnderPageLayout>
  );
}
