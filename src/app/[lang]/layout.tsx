import type { Metadata, Viewport } from "next";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../globals.css";
import { fontVariables } from "../fonts";
import { StarFieldGate } from "@/components/StarField/StarFieldGate";
import { LocaleMemory } from "@/components/thales/LocaleMemory";
import { SITE_URL } from "@/content/site";
import { getContent } from "@/content";
import { person, technologies } from "@/content/shared";
import { defaultLocale, localePath, locales, ogLocale } from "@/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang, t } = getContent((await params).lang);
  const languages = Object.fromEntries(locales.map((l) => [l, localePath(l)]));

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t.meta.title, template: `%s | ${person.name}` },
    description: t.meta.description,
    applicationName: person.name,
    authors: [{ name: person.name, url: SITE_URL }],
    creator: person.name,
    keywords: [person.name, "Thalesousa", ...t.meta.keywords, ...t.services.items.map((s) => s.title), ...technologies],
    alternates: {
      canonical: localePath(lang),
      languages: { ...languages, "x-default": localePath(defaultLocale) },
      types: { "text/markdown": localePath(lang, "/llms.txt") },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    openGraph: {
      type: "profile",
      locale: ogLocale[lang],
      alternateLocale: locales.filter((l) => l !== lang).map((l) => ogLocale[l]),
      url: localePath(lang),
      siteName: person.name,
      title: t.meta.title,
      description: t.meta.description,
      firstName: person.givenName,
      lastName: person.familyName,
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
  };
}

export const viewport: Viewport = { themeColor: "#faf8f5" };

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang, t } = getContent((await params).lang);

  return (
    <html lang={lang} data-theme="night">
      <head>
        <link rel="icon" href="/logo.svg" type="image/svg+xml" />
        <link rel="alternate" type="text/markdown" href={localePath(lang, "/llms.txt")} title={t.meta.llmsLinkTitle} />
      </head>
      <body className={`${fontVariables} font-dm`}>
        <LocaleMemory lang={lang} />
        <StarFieldGate />
        <div className="relative z-10">
          {children}
        </div>
        <ToastContainer
          theme="dark"
          position="bottom-left"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
      </body>
    </html>
  );
}
