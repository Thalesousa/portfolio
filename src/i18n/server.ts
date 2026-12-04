import { cookies } from "next/headers";
import { LOCALE_COOKIE, defaultLocale, isLocale, type Locale } from "./config";

/** Idioma salvo no navegador (cookie), ou pt-BR se a pessoa nunca escolheu. */
export async function getSavedLocale(): Promise<Locale> {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value ?? "";
  return isLocale(value) ? value : defaultLocale;
}
