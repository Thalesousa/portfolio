import type { Content } from "@/content";
import { brands } from "@/content/shared";

/** Faixa de marcas no estilo Mintlify: texto curto + nomes em cinza rolando. */
export function LogoStrip({ t }: { t: Content["t"] }) {
  return (
    <section className="logoStrip cross" aria-label={t.brands.ariaLabel}>
      <p className="logoStrip__label body">{t.brands.label}</p>
      <div className="logoStrip__viewport">
        <ul className="logoStrip__track">
          {[...brands, ...brands].map((brand, i) => (
            <li key={i} className="display" aria-hidden={i >= brands.length}>
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
