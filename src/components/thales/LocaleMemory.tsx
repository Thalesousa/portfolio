"use client";

import { useEffect } from "react";
import { LOCALE_COOKIE, type Locale } from "@/i18n/config";

/** Guarda no navegador o idioma da página aberta (inclusive quando a pessoa troca no seletor). */
export function LocaleMemory({ lang }: { lang: Locale }) {
  useEffect(() => {
    document.cookie = `${LOCALE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
  }, [lang]);
  return null;
}
