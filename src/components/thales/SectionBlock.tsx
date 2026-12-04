import { ReactNode } from "react";

interface SectionBlockProps {
  title: string;
  icon: ReactNode;
  children: ReactNode;
}

export function SectionBlock({ title, icon, children }: SectionBlockProps) {
  return (
    <div className="block sectionBlock anima">
      <div className="sectionBlock__top">
        <span className="subheading">{title}</span>
        <div className="sectionBlock__icon" aria-hidden="true">
          {icon}
        </div>
      </div>
      <div className="sectionBlock__bottom">
        <p className="body">{children}</p>
      </div>
    </div>
  );
}
