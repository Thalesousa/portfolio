import type { Metadata } from "next";
import "../thales.css";
import { NotFoundView } from "@/components/thales/NotFoundView";
import { getSavedLocale } from "@/i18n/server";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

export default async function NotFound() {
  return <NotFoundView locale={await getSavedLocale()} />;
}
