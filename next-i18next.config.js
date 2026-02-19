/** @type {import('next-i18next').UserConfig} */
module.exports = {
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ka"],
  },
  reloadOnPrerender: process.env.NODE_ENV === 'development',
};