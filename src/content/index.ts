import { defaultLocale, isLocale, type Locale } from "@/i18n/config";
import { en } from "./locales/en";
import { es } from "./locales/es";
import { ptBR } from "./locales/pt-BR";
import { jobs, type Brand } from "./shared";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = { "pt-BR": ptBR, en, es };

export interface Experience {
  company: string;
  brand: Brand;
  url?: string;
  months: number;
  headline: [string, string];
  role: string;
  roleNote?: string;
  description: string;
  period: string;
  stack: string[];
}

/** "2024-06" -> "jun/2024" (pt-BR), "Jun 2024" (en), "jun 2024" (es). */
function formatMonth(ym: string, locale: Locale) {
  const [y, m] = ym.split("-").map(Number);
  const month = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" })
    .format(new Date(Date.UTC(y, m - 1, 1)))
    .replace(".", "");
  return locale === "pt-BR" ? `${month}/${y}` : `${month} ${y}`;
}

/** Mês atual em "AAAA-MM", para empregos em andamento. */
function thisMonth() {
  const now = new Date();
  return `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
}

/** Meses de trabalho, contando o mês de início e o de saída. */
function monthsBetween(start: string, end: string) {
  const [y1, m1] = start.split("-").map(Number);
  const [y2, m2] = end.split("-").map(Number);
  return (y2 - y1) * 12 + (m2 - m1) + 1;
}

export function getContent(locale: string) {
  const lang: Locale = isLocale(locale) ? locale : defaultLocale;
  const t = dictionaries[lang];
  const experiences: Experience[] = jobs.map((job, i) => ({
    company: job.company,
    brand: job.brand,
    url: job.url,
    months: monthsBetween(job.start, job.end ?? thisMonth()),
    stack: job.stack,
    period: `${formatMonth(job.start, lang)} – ${job.end ? formatMonth(job.end, lang) : t.experience.duration.present}`,
    ...t.experience.items[i],
  }));
  return { lang, t, experiences };
}

export type Content = ReturnType<typeof getContent>;
