import { CSSProperties, ElementType } from "react";

interface SplitHeadingProps {
  lines: string[];
  as?: ElementType;
  className?: string;
}

/** Título com revelação palavra por palavra (.h-anim). */
export function SplitHeading({ lines, as: Tag = "h2", className = "" }: SplitHeadingProps) {
  return (
    <Tag className={`h1 h-anim anima ${className}`} aria-label={lines.join(" ")}>
      {lines.map((line, l) => (
        <span className="h-line" key={l} aria-hidden="true">
          {line.split(" ").map((word, i) => (
            <span key={i}>
              <span className="h-word" style={{ "--line": l, "--i": i } as CSSProperties}>
                {word}
              </span>{" "}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
