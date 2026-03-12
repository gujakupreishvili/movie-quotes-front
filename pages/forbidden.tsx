import { ErrorPage,  Wizard } from "@/components";
import { getTranslations } from "@/helper/getTranslations";
import { useTranslation } from "next-i18next";

export const getStaticProps = getTranslations([
 "errorPage"
]);
export default function Forbidden() {
  const { t } = useTranslation("errorPage");

  return (
    <ErrorPage
      icon ={<Wizard />}
      errorMessage={t("You shall not pass")}
      description={t("Sorry")}
      buttonText={t("return Home")}
    />
  );
}