import { ProfileDesktop, ProfileMobile } from "@/components";
import InnerPageLayout from "@/layout/innerPageLayout/InnerPageLayout";

export default function Profile() {
  return (
    <InnerPageLayout>
      <ProfileMobile />
      <ProfileDesktop />
    </InnerPageLayout>
  );
}
