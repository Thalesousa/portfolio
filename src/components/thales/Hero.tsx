import Image from "next/image";
import { TbBrain, TbCode, TbDownload } from "react-icons/tb";
import type { Content } from "@/content";
import { person } from "@/content/shared";
import { SplitHeading } from "./SplitHeading";
import { Button } from "./Button";

/**
 * Estrutura do hero do Mintlify (título em dois tons, subtítulo, dois CTAs
 * e uma "janela de produto") com o painel azul do Patch System dentro da janela.
 */
export function Hero({ t, cvLink }: { t: Content["t"]; cvLink?: string }) {
  return (
    <section className="homeHero anima" id="inicio">
      <div className="homeHero__head">
        <SplitHeading as="h1" className="homeHero__heading twoTone" lines={[person.name, t.role]} />

        <p className="homeHero__intro body body--large">{t.intro}</p>

        <div className="homeHero__ctas">
          <Button href="#contato">{t.hero.ctaPrimary}</Button>
          {/* Com currículo configurado, o segundo botão vira o download; sem ele, leva à trajetória. */}
          {cvLink ? (
            <Button href={cvLink} external className="button--light">
              {t.hero.ctaCv} <TbDownload aria-hidden="true" />
            </Button>
          ) : (
            <Button href="#trajetoria" className="button--light">
              {t.hero.ctaSecondary}
            </Button>
          )}
        </div>
      </div>

      <div className="homeHero__window">
        <div className="homeHero__chrome" aria-hidden="true">
          <span />
          <span />
          <span />
          <em>thalesousa.vercel.app</em>
        </div>

        <div className="homeHero__panel bgPrimary">
          <div className="homeHero__mid">
            <div className="homeHero__midLine">
              <div className="homeHero__midLineInner">
                <TbCode aria-hidden="true" />
                <span className="subheading subheading--small">{t.heroLeft}</span>
              </div>
            </div>

            <div className="homeHero__image">
              <Image src="/spaceman.png" alt={t.hero.imageAlt} width={314} height={338} priority />
            </div>

            <div className="homeHero__midLine">
              <div className="homeHero__midLineInner">
                <span className="subheading subheading--small">{t.heroRight}</span>
                <TbBrain aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
