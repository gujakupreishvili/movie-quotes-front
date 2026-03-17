import landing1 from "@/assets/landing-01.jpg";
import landing2 from "@/assets/landing-02.jpg";
import landing3 from "@/assets/landing-03.jpg";
import { GetStart, Header, Parallax } from "@/components";
import { getTranslations } from "@/helper/getTranslations";
import { useCheckCredentials } from "@/hook/useCheckCredentials";
import { useTranslation } from "next-i18next";

export const getStaticProps = getTranslations(["landing",  "auth", "header"]);
export default function Home() {
  const { t } = useTranslation("landing");
  useCheckCredentials()
  return (
    <div>
      <Header />
      <div className="bg-darkgray h-[80vh] w-full flex flex-col items-center justify-center gap-4">
        <p className="text-2xl lg:text-6xl font-family-montserrat font-bold text-cream text-center w-[85%] lg:w-[50%]">
          {t("greeting")}
        </p>
        <GetStart />
      </div>
      <Parallax
        image={landing1}
        text={t("quote1")}
        movie={t("author1")}
      />

      <Parallax
        image={landing2}
        text={t("quote2")}
        movie={t("author2")}
      />

      <Parallax
        image={landing3}
        text={t("quote3")}
        movie={t("author3")}
      />
      <div className=" w-full  text-cream bg-slate py-4 px-4 lg:px-17.5 font-family-helvetica-geo font-medium">© 2022 movie quotes. All rights reserved.</div>
    </div>
  );
}
