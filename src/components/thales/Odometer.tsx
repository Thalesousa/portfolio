import { CSSProperties } from "react";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/** Contador em odômetro: cada dígito é uma coluna 0–9 que rola até o valor quando entra na tela. */
export function Odometer({ value }: { value: number }) {
  return (
    <span className="odo anima" aria-hidden="true">
      {String(value)
        .split("")
        .map((digit, c) => (
          <span key={c} className="odo__col" style={{ "--d": Number(digit), "--c": c } as CSSProperties}>
            <span className="odo__reel">
              {DIGITS.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ))}
    </span>
  );
}
