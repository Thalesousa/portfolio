import type { Content } from "@/content";
import { START_YEAR, jobs } from "@/content/shared";
import { Odometer } from "./Odometer";
import { SplitHeading } from "./SplitHeading";

/** Linha de células com números (Mintlify) sobre o painel escuro. */
export function Numbers({ t }: { t: Content["t"] }) {
  const n = t.numbers;
  const years = new Date().getFullYear() - START_YEAR;
  const companies = new Set(jobs.map((j) => j.company)).size;

  const items = [
    { value: years, suffix: "+", label: n.years.replace("{year}", String(START_YEAR)) },
    { value: companies, suffix: "", label: n.companies },
    { value: n.areaList.length, suffix: "", label: n.areas },
  ];

  return (
    <section className="numbers bgDark" aria-label={n.ariaLabel}>
      <div className="sectionCounter sectionCounter--white anima" aria-hidden="true" />
      <div className="numbers__head">
        <SplitHeading className="twoTone" lines={n.heading} />
        <p className="body">{n.text}</p>
      </div>

      <ul className="numbers__row">
        {items.map((item) => (
          <li key={item.label} className="numbers__cell">
            <p className="numbers__big display" aria-label={`${item.value}${item.suffix} ${item.label}`}>
              <Odometer value={item.value} />
              {item.suffix ? <span className="plus" aria-hidden="true">{item.suffix}</span> : null}
            </p>
            <p className="numbers__caption body" aria-hidden="true">
              {item.label}
            </p>
          </li>
        ))}
      </ul>

    </section>
  );
}
