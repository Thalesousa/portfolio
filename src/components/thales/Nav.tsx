"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "./Button";
import type { Content } from "@/content";
import { socials } from "@/content/shared";
import { LangSwitch } from "./LangSwitch";
import { LogoMark } from "./LogoMark";


export function Nav({ t, lang, cvLink }: { t: Content["t"]; lang: Content["lang"]; cvLink?: string }) {
  const links = [
    { href: "#sobre", label: t.nav.about },
    { href: "#servicos", label: t.nav.services },
    { href: "#trajetoria", label: t.nav.experience },
    { href: "#contato", label: t.nav.contact },
  ];
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // Logo fica na cor primária depois que o hero sai da tela
  useEffect(() => {
    const hero = document.getElementById("inicio");
    const onScroll = () => {
      const limit = hero ? hero.offsetHeight - 60 : 600;
      setDark(window.scrollY > limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <nav className={`nav ${open ? "is-open" : ""} ${dark ? "is-dark" : ""}`} aria-label={t.nav.label}>
      <div className="nav__overlay" onClick={close} aria-hidden="true" role="presentation" />

      <div className="nav__bar">
        <a className="nav__logo" href="#inicio" onClick={close}>
          <LogoMark />
        </a>
        <ul className="nav__inline">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="underlink">
                {link.label}
              </a>
            </li>
          ))}
          <li className="nav__inlineLang">
            <LangSwitch id="lang-nav" current={lang} label={t.nav.language} />
          </li>
        </ul>
        <Button href="#contato" className="nav__ctaButton" onClick={close}>
          {t.nav.cta}
        </Button>
        <button
          className="nav__toggle"
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className="nav__menuBg" />

      <div className="nav__menu" id="nav-menu">
        <span className="nav__linksHeader eyebrow">{t.nav.menuHeader}</span>
        <div>
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav__menuLink display" onClick={close}>
              <span>{link.label}</span>
            </a>
          ))}
        </div>

        <div className="nav__menuInfo">
          <span className="eyebrow">{t.nav.findMe}</span>
          {socials.map((s) => (
            <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="underlink">
              {s.label}
            </a>
          ))}
          <span className="eyebrow">{t.nav.language}</span>
          <LangSwitch id="lang-menu" current={lang} label={t.nav.language} className="langSelect--menu" />
        </div>

        {cvLink ? (
          <div className="nav__bottom">
            <Button href={cvLink} external>
              {t.nav.downloadCv}
            </Button>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
