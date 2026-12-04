"use client";

import Image from "next/image";
import { type CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import type { Content } from "@/content";
import { SplitHeading } from "./SplitHeading";

type Duration = Content["t"]["experience"]["duration"];

/** 5 -> [5 meses]; 24 -> [2 anos]; 15 -> [1 ano, 3 meses]. Até 11 meses fica só em meses. */
function durationParts(months: number, d: Duration) {
  const unit = (n: number, [one, many]: [string, string]) => (n === 1 ? one : many);
  if (months < 12) return [{ n: months, unit: unit(months, d.month) }];
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [{ n: years, unit: unit(years, d.year) }];
  if (rest) parts.push({ n: rest, unit: unit(rest, d.month) });
  return parts;
}

/**
 * Trajetória em carrossel, no formato das customer stories do Mintlify:
 * cards grandes na cor da marca de cada empresa, com a logo no painel da direita
 * (ou o satélite, quando a empresa não tem logo), o próximo aparecendo na borda.
 */
export function Experience({ t, experiences }: Pick<Content, "t" | "experiences">) {
  const e = t.experience;
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const cards = el.querySelectorAll<HTMLElement>(".story");
    const first = cards[0];
    const last = cards[cards.length - 1];
    if (!first || !last) return;
    // fim = último card já alinhado onde o primeiro começa
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft >= last.offsetLeft - first.offsetLeft - 8 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [update]);

  /** Posição de rolagem de cada card (alinhado onde o primeiro começa). */
  const stops = () => {
    const el = track.current;
    const cards = el ? Array.from(el.querySelectorAll<HTMLElement>(".story")) : [];
    const base = cards[0]?.offsetLeft ?? 0;
    return cards.map((c) => c.offsetLeft - base);
  };

  const current = () => {
    const x = track.current?.scrollLeft ?? 0;
    const list = stops();
    return list.reduce((best, stop, i) => (Math.abs(stop - x) < Math.abs(list[best] - x) ? i : best), 0);
  };

  const scrollToCard = (index: number) => {
    const list = stops();
    const i = Math.max(0, Math.min(list.length - 1, index));
    track.current?.scrollTo({ left: list[i], behavior: "smooth" });
  };

  const go = (dir: 1 | -1) => scrollToCard(current() + dir);

  // Clicar e arrastar com o mouse (no toque, a rolagem nativa já resolve).
  const drag = useRef<{ x: number; left: number; from: number; moved: boolean } | null>(null);

  const onPointerDown = (ev: React.PointerEvent<HTMLDivElement>) => {
    if (ev.pointerType !== "mouse" || ev.button !== 0) return;
    const el = track.current;
    if (!el) return;
    drag.current = { x: ev.clientX, left: el.scrollLeft, from: current(), moved: false };
    el.setPointerCapture(ev.pointerId);
    el.classList.add("is-dragging");
  };

  const onPointerMove = (ev: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = track.current;
    if (!d || !el) return;
    const dx = ev.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    el.scrollLeft = d.left - dx;
  };

  const endDrag = (ev: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = track.current;
    if (!d || !el) return;
    drag.current = null;
    if (el.hasPointerCapture(ev.pointerId)) el.releasePointerCapture(ev.pointerId);
    const dx = ev.clientX - d.x;
    // passou de 80px: vai para o próximo/anterior; senão, volta para o card de onde saiu
    const target = dx < -80 ? d.from + 1 : dx > 80 ? d.from - 1 : d.from;
    // devolve o snap só depois da animação, para ele não brigar com o scroll suave
    scrollToCard(target);
    window.setTimeout(() => el.classList.remove("is-dragging"), 450);
  };

  return (
    <section className="experience cross" id="trajetoria">
      <div className="experience__head">
        <div className="sectionCounter anima" aria-hidden="true" />
        <SplitHeading className="twoTone" lines={e.heading} />
        <div className="carouselNav">
          <button type="button" className="carouselNav__btn" onClick={() => go(-1)} disabled={edges.start} aria-label={e.prev}>
            <TbChevronLeft />
          </button>
          <button type="button" className="carouselNav__btn" onClick={() => go(1)} disabled={edges.end} aria-label={e.next}>
            <TbChevronRight />
          </button>
        </div>
      </div>

      <div
        ref={track}
        className="stories"
        onScroll={update}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        // Área com rolagem precisa receber foco para quem navega pelo teclado conseguir rolar.
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        role="region"
        aria-label={e.carouselLabel}
      >
        <ol className="stories__list">
        {experiences.map((exp) => {
          const { logo, bg, fg, accent } = exp.brand;
          const style = { "--bg": bg, ...(accent ? { "--accent": accent } : {}) } as CSSProperties;
          return (
            <li key={`${exp.company}-${exp.period}`} className={`story story--${fg}`} style={style}>
              <div className="story__content">
                <div className="story__brand">
                  <span className="story__wordmark display">{exp.company}</span>
                  <span className="story__period">{exp.period}</span>
                </div>

                <h3 className="story__headline">
                  <strong>{exp.headline[0]}</strong> {exp.headline[1]}
                </h3>

                <div className="story__stats">
                  <p className="story__stat">
                    <span className="story__statValue">
                      {durationParts(exp.months, e.duration).map((part, k) => (
                        <span key={k} className="story__statPart">
                          {part.n}
                          <small>{part.unit}</small>
                        </span>
                      ))}
                    </span>
                    <span className="story__statLabel">{e.duration.label}</span>
                  </p>
                  <p className="story__stat">
                    <span className="story__statLabel story__role">{exp.role}</span>
                    {exp.roleNote ? <span className="story__roleNote">{exp.roleNote}</span> : null}
                  </p>
                </div>

                <p className="story__text">{exp.description}</p>

                <ul className="story__stack" aria-label={e.stackLabel}>
                  {exp.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>

              {logo ? (
                <div className="story__art story__art--logo">
                  <Image src={logo.src} alt={`Logo ${exp.company}`} width={logo.width} height={logo.height} loading="eager" draggable={false} />
                </div>
              ) : (
                <div className="story__art" aria-hidden="true">
                  <Image src="/satellite.png" alt="" width={420} height={452} loading="eager" draggable={false} />
                </div>
              )}
            </li>
          );
        })}
        </ol>
      </div>
    </section>
  );
}
