"use client";

import Link from "next/link";
import { type ReactElement, useEffect, useRef, useState } from "react";
import { TbChevronDown } from "react-icons/tb";
import { localeLabel, localePath, locales, type Locale } from "@/i18n/config";

/** Bandeiras em SVG (emoji de bandeira não aparece no Windows). Inglês usa a dos EUA. */
const FLAGS: Record<Locale, ReactElement> = {
  "pt-BR": (
    <svg viewBox="0 0 28 20">
      <rect width="28" height="20" fill="#009c3b" />
      <path d="M14 2.5 25.5 10 14 17.5 2.5 10z" fill="#ffdf00" />
      <circle cx="14" cy="10" r="4.6" fill="#002776" />
      <path d="M9.6 9.1c3-.6 6.2-.1 8.8 1.5" stroke="#fff" strokeWidth=".9" fill="none" />
    </svg>
  ),
  en: (
    <svg viewBox="0 0 28 20">
      <rect width="28" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="28" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="12" height={(20 / 13) * 7} fill="#3c3b6e" />
    </svg>
  ),
  es: (
    <svg viewBox="0 0 28 20">
      <rect width="28" height="20" fill="#aa151b" />
      <rect y="5" width="28" height="10" fill="#f1bf00" />
    </svg>
  ),
};

function Flag({ locale }: { locale: Locale }) {
  return (
    <span className="langSelect__flag" aria-hidden="true">
      {FLAGS[locale]}
    </span>
  );
}

interface LangSwitchProps {
  /** id único da lista na página (o seletor aparece em mais de um lugar). */
  id: string;
  current: Locale;
  label: string;
  /** "down" abre para baixo (nav), "up" para cima (rodapé, fim da página). */
  placement?: "down" | "up";
  className?: string;
}

/** Select de idioma com bandeiras: botão com o idioma atual + lista de links para as outras versões. */
export function LangSwitch({ id, current, label, placement = "down", className = "" }: LangSwitchProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = `${id}-list`;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className={`langSelect langSelect--${placement} ${open ? "is-open" : ""} ${className}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        className="langSelect__button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${label}: ${localeLabel[current].name}`}
        onClick={() => setOpen((v) => !v)}
      >
        <Flag locale={current} />
        <span>{localeLabel[current].short}</span>
        <TbChevronDown className="langSelect__chevron" aria-hidden="true" />
      </button>

      <ul className="langSelect__list" id={listId} hidden={!open}>
        {locales.map((locale) => (
          <li key={locale}>
            <Link
              href={localePath(locale)}
              hrefLang={locale}
              lang={locale}
              aria-current={locale === current ? "page" : undefined}
              className="langSelect__option"
              onClick={() => setOpen(false)}
            >
              <Flag locale={locale} />
              <span>{localeLabel[locale].name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
