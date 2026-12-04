import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/content/site";
import { defaultLocale, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const languages = Object.fromEntries(locales.map((l) => [l, absoluteUrl(l)]));

  return [
    ...locales.map((locale) => ({
      url: absoluteUrl(locale),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: locale === defaultLocale ? 1 : 0.9,
      alternates: { languages: { ...languages, "x-default": absoluteUrl(defaultLocale) } },
    })),
    { url: absoluteUrl(defaultLocale, "/projetos"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
}
