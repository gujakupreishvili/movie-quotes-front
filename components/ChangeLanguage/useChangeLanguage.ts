import { useRouter } from "next/router";
import { useState } from "react";

export const useChangeLangueage = () => {
  const router = useRouter();
  const [changeLang, setChangeLang] = useState(false);
  
  const checkLanguage = () => {
    setChangeLang(!changeLang);
  };

  const chooseLanguage = (newLang: string) => {
    const { pathname, query, asPath } = router;
    router.push({ pathname, query }, asPath, { locale: newLang });
  };

  return {
    checkLanguage,
    changeLang,
    chooseLanguage,
    currentLocale: router.locale || "en",
  };
};