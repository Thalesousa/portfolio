import Image from "next/image";
import { localePath, type Locale } from "@/i18n/config";
import { LogoMark } from "./LogoMark";

const COPY: Record<Locale, { title: string; text: string; back: string }> = {
  "pt-BR": { title: "Fora de órbita.", text: "Esta página não existe ou mudou de endereço.", back: "Voltar ao início" },
  en: { title: "Out of orbit.", text: "This page doesn't exist or has moved.", back: "Back to home" },
  es: { title: "Fuera de órbita.", text: "Esta página no existe o cambió de dirección.", back: "Volver al inicio" },
};

/*
 * Links <a> comuns de propósito: a 404 global não tem o layout de idioma acima dela, então a
 * navegação no cliente do <Link> troca a URL mas deixa a 404 na tela. Recarregar a página resolve.
 */

/** 404 no idioma salvo no navegador. O zero do "404" é a janela do hero, com o astronauta à deriva. */
export function NotFoundView({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const home = localePath(locale);

  return (
    <div className="thales notFound">
      <div className="rails" aria-hidden="true" />
      <header className="notFound__bar">
        <a href={home} className="notFound__logo" aria-label="Thales Sousa">
          <LogoMark />
        </a>
      </header>

      <main className="notFound__main">
        <p className="notFound__code display" aria-hidden="true">
          <span>4</span>
          <span className="notFound__window">
            <span className="notFound__chrome">
              <i />
              <i />
              <i />
            </span>
            <span className="notFound__panel bgPrimary">
              <Image className="notFound__astronaut" src="/spaceman.png" alt="" width={314} height={338} priority />
            </span>
          </span>
          <span>4</span>
        </p>

        <div className="notFound__copy">
          <h1 className="subheading">{c.title}</h1>
          <p className="body body--large">{c.text}</p>
          <a href={home} className="button">
            <span className="button__inner">{c.back}</span>
            <span className="button__inner" aria-hidden="true">
              {c.back}
            </span>
          </a>
        </div>
      </main>
    </div>
  );
}
