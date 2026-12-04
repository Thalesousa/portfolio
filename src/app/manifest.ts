import type { MetadataRoute } from "next";
import { getContent } from "@/content";
import { person } from "@/content/shared";
import { defaultLocale } from "@/i18n/config";

export default function manifest(): MetadataRoute.Manifest {
  const { t } = getContent(defaultLocale);
  return {
    name: t.meta.title,
    short_name: person.name,
    description: t.meta.description,
    start_url: "/",
    display: "browser",
    background_color: "#faf8f5",
    theme_color: "#3b3bd4",
    lang: defaultLocale,
    icons: [{ src: "/logo.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
