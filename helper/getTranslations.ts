import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import type { GetStaticProps } from "next";

export const getTranslations = (namespaces: string[] = ["landing"]): GetStaticProps => 
  async ({ locale }) => ({
    props: {
      ...(await serverSideTranslations(locale ?? "en", namespaces)),
    },
  });