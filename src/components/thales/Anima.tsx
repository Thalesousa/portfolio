"use client";

import { useEffect } from "react";

/**
 * Motion do design system: adiciona `.in` quando um `.anima` entra na tela
 * e anima os contadores `[data-count-to]` uma única vez.
 */
export function Anima() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const runCounter = (el: HTMLElement) => {
      const to = Number(el.dataset.countTo);
      const duration = Number(el.dataset.countTime ?? 1200);
      if (reduced) {
        el.textContent = String(to);
        return;
      }
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(to * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.add("in");
          if (el.dataset.countTo) runCounter(el);
          observer.unobserve(el);
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    document.querySelectorAll<HTMLElement>(".thales .anima").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
