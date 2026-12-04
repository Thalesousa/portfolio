import type { Content } from "@/content";
import { person, socials } from "@/content/shared";
import { LogoMark } from "./LogoMark";
import { LangSwitch } from "./LangSwitch";

/** Rodapé claro em colunas, no formato do Mintlify. */
export function SiteFooter({ t, lang, cvLink }: { t: Content["t"]; lang: Content["lang"]; cvLink?: string }) {
  const year = new Date().getFullYear();
  const f = t.footer;

  return (
    <footer className="siteFooter cross">
      <div className="siteFooter__top">
        <div className="siteFooter__brand">
          <LogoMark className="siteFooter__logo" />
          <p className="body">{t.intro}</p>
        </div>

        <nav className="siteFooter__cols" aria-label={f.label}>
          <div className="siteFooter__col">
            <span className="eyebrow">{f.navigation}</span>
            <a href="#sobre" className="underlink">{t.nav.about}</a>
            <a href="#servicos" className="underlink">{t.nav.services}</a>
            <a href="#trajetoria" className="underlink">{t.nav.experience}</a>
            <a href="#contato" className="underlink">{t.nav.contact}</a>
          </div>
          <div className="siteFooter__col">
            <span className="eyebrow">{f.socials}</span>
            {socials.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" className="underlink">
                {s.label}
              </a>
            ))}
          </div>
          <div className="siteFooter__col">
            <span className="eyebrow">{f.contact}</span>
            <a href={`mailto:${person.email}`} className="underlink">
              {person.email}
            </a>
            {cvLink ? (
              <a href={cvLink} target="_blank" rel="noopener noreferrer" className="underlink">
                {f.downloadCv}
              </a>
            ) : null}
          </div>
        </nav>
      </div>

      <div className="siteFooter__bottom">
        <span>
          © {year} {person.name}
        </span>
        <LangSwitch id="lang-footer" current={lang} label={t.nav.language} placement="up" />
        <a href="#inicio" className="underlink">
          {f.backToTop}
        </a>
      </div>
    </footer>
  );
}
