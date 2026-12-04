import { localePath, type Locale } from "@/i18n/config";

/**
 * URL pública do site. Defina NEXT_PUBLIC_SITE_URL no deploy (ex.: https://seudominio.com).
 * Sem ela, usa o domínio de produção da Vercel e, por último, thalesousa.vercel.app.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "https://thalesousa.vercel.app"
).replace(/\/$/, "");

/** URL absoluta de uma página num idioma. */
export function absoluteUrl(locale: Locale, path = "") {
  const p = localePath(locale, path);
  return p === "/" ? SITE_URL : `${SITE_URL}${p}`;
}
