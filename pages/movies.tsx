import { getTranslations } from "@/helper/getTranslations";
import InnerPageLayout from "@/layout/innerPageLayout/InnerPageLayout";

export const getStaticProps = getTranslations(["header", "sidebar"]);
export default function Movies() {
  return (
    <InnerPageLayout>
      <div></div>
    </InnerPageLayout>
  );
}
