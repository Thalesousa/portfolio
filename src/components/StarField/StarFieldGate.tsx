"use client";

import { usePathname } from "next/navigation";
import StarField from "./index";
import { localePath, locales } from "@/i18n/config";

/** O fundo de estrelas só aparece nas páginas que ainda usam o tema antigo. */
const HOME_PATHS = new Set(locales.map((l) => localePath(l)));

export function StarFieldGate() {
  const pathname = usePathname();
  if (HOME_PATHS.has(pathname)) return null;
  return <StarField />;
}
