import { ReactNode } from "react";
import { TbBolt, TbBrain, TbCreditCard, TbRobot, TbSpeakerphone, TbTrafficLights } from "react-icons/tb";
import type { Content } from "@/content";
import { SplitHeading } from "./SplitHeading";
import { Banners } from "./Banners";

const ICONS: ReactNode[] = [
  <TbTrafficLights key="t" />,
  <TbSpeakerphone key="c" />,
  <TbCreditCard key="p" />,
  <TbBolt key="r" />,
  <TbBrain key="i" />,
  <TbRobot key="a" />,
];

/** Bento do Mintlify (células separadas por linhas finas) + faixas rolantes do Patch System. */
export function Services({ t }: { t: Content["t"] }) {
  return (
    <section className="services cross" id="servicos">
      <div className="services__head">
        <div className="sectionCounter anima" aria-hidden="true" />
        <SplitHeading className="twoTone" lines={t.services.heading} />
      </div>

      <ul className="bento">
        {t.services.items.map((service, i) => (
          <li key={service.title} className="bento__cell">
            <span className="bento__icon" aria-hidden="true">
              {ICONS[i]}
            </span>
            <h3 className="subheading">{service.title}</h3>
            <p className="body">{service.text}</p>
          </li>
        ))}
      </ul>

      <Banners
        rows={t.services.banners}
      />
    </section>
  );
}
