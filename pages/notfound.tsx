import { ErrorPage,  Ghost,  Wizard } from "@/components";
import { getTranslations } from "@/helper/getTranslations";
import { useTranslation } from "next-i18next";

export const getStaticProps = getTranslations([
 "errorPage"
]);
export default function NotFound() {
  const { t } = useTranslation("errorPage");

  return (
    <ErrorPage
      icon ={<Ghost />}
      isElips
      errorMessage={t("Whoops!")}
      description={t("We can't")}
      buttonText={t("return Home")}
    />
  );
}