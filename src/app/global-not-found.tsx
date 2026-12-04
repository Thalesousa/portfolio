import type { Metadata } from "next";
import "./globals.css";
import "./thales.css";
import { fontVariables } from "./fonts";
import { NotFoundView } from "@/components/thales/NotFoundView";
import { getSavedLocale } from "@/i18n/server";

export const metadata: Metadata = {
  title: "404 | Thales Sousa",
  description: "Página não encontrada · Page not found · Página no encontrada",
  robots: { index: false },
};

/** 404 de URLs fora de qualquer idioma (o layout raiz vive em app/[lang]). Responde no idioma salvo no navegador. */
export default async function GlobalNotFound() {
  const locale = await getSavedLocale();

  return (
    <html lang={locale}>
      <body className={fontVariables}>
        <NotFoundView locale={locale} />
      </body>
    </html>
  );
}
