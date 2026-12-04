/** Idiomas do portfólio. pt-BR é o padrão e fica sem prefixo na URL (/), os demais em /en e /es. */
export const locales = ["pt-BR", "en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt-BR";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Caminho público de uma página no idioma (pt-BR sem prefixo). */
export function localePath(locale: Locale, path = ""): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return `${prefix}${path}` || "/";
}

export const ogLocale: Record<Locale, string> = { "pt-BR": "pt_BR", en: "en_US", es: "es_ES" };

/** Nome de cada idioma escrito nele mesmo, para o seletor. */
export const localeLabel: Record<Locale, { short: string; name: string }> = {
  "pt-BR": { short: "PT", name: "Português" },
  en: { short: "EN", name: "English" },
  es: { short: "ES", name: "Español" },
};

/** Cookie com o último idioma usado; a 404 lê esse valor para responder na língua da pessoa. */
export const LOCALE_COOKIE = "lang";
