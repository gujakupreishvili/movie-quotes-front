import { ProfileDesktop, ProfileMobile } from "@/components";
import { getTranslations } from "@/helper/getTranslations";
import InnerPageLayout from "@/layout/innerPageLayout/InnerPageLayout";

export const getStaticProps = getTranslations(["header", "sidebar"]);
export default function Profile() {
  return (
    <InnerPageLayout>
      <ProfileMobile />
      <ProfileDesktop />
    </InnerPageLayout>
  );
}
