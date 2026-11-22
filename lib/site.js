// Public address of the site, used for search engines and link previews. Vercel picks the custom
// domain automatically once one is added (VERCEL_PROJECT_PRODUCTION_URL); APP_URL is the fallback.
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.APP_URL || "http://localhost:3000";

// Search text. Exception to the Turkish-style alphabet rule (approved by the owner): descriptions and
// keywords that search engines read use the standard Uzbek spelling people type into Google/Yandex.
export const SEO_DESCRIPTION = "Regulus — ingliz tilini o'zbek tilida bepul o'rganing: qisqa darslar, lug'at, talaffuz va AI ustoz. Ingliz tili darslari noldan B2 darajagacha, bolalar va kattalar uchun.";
export const SEO_KEYWORDS = [
  "ingliz tili", "ingliz tilini o'rganish", "ingliz tili darslari", "ingliz tili o'zbek tilida", "ingliz tili bepul",
  "ingliz tili noldan", "ingliz tili bolalar uchun", "english uzbek", "learn english uzbek", "Regulus",
];
