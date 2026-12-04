"use client";

import { Fragment, useEffect, useRef } from "react";
import { TbStarFilled } from "react-icons/tb";

/** Faixas rolantes ligadas ao scroll (linhas alternam de direção). */
export function Banners({ rows }: { rows: string[][] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const rails = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = wrap.current;
      if (!el) return;
      const progress = window.innerHeight - el.getBoundingClientRect().top;
      rails.current.forEach((rail, i) => {
        if (!rail) return;
        const half = rail.scrollWidth / 2;
        const dir = i % 2 === 0 ? -1 : 1;
        let x = (progress * 0.35 * dir) % half;
        if (x > 0) x -= half;
        rail.style.transform = `translate3d(${x}px, -50%, 0)`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="banners" ref={wrap} aria-hidden="true">
      {rows.map((words, r) => (
        <div className="rollingBanner display" key={r}>
          <div
            className="rollingBanner__rail"
            ref={(el) => {
              rails.current[r] = el;
            }}
          >
            {[0, 1, 2, 3].map((copy) => (
              <Fragment key={copy}>
                {words.map((w) => (
                  <Fragment key={w}>
                    <span>{w}</span>
                    <TbStarFilled />
                  </Fragment>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
