"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TbMoodSmile } from "react-icons/tb";
import type { Content } from "@/content";
import { aboutImages } from "@/content/shared";
import { SectionBlock } from "./SectionBlock";

/** Padrão "lista ativa": o item no meio da tela acende e troca a imagem fixa. */
export function About({ t }: { t: Content["t"] }) {
  const about = t.about;
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    items.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about cross" id="sobre">
      <div className="grid">
        <div className="col about__side">
          <SectionBlock title={about.title} icon={<TbMoodSmile />}>
            {about.text}
          </SectionBlock>
          <div className="block about__images" aria-hidden="true">
            {about.highlights.map((text, i) => (
              <div key={text} className={`about__image ${i === active ? "active" : ""}`}>
                <Image src={aboutImages[i]} alt="" width={280} height={320} />
              </div>
            ))}
          </div>
        </div>

        <div className="col">
          <div className="block about__list display">
            <div className="sectionCounter anima" aria-hidden="true" />
            <ol>
            {about.highlights.map((text, i) => (
              <li
                key={text}
                data-index={i}
                ref={(el) => {
                  items.current[i] = el;
                }}
                className={`about__item ${i === active ? "active" : ""}`}
              >
                <span>{text}</span>
              </li>
            ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
