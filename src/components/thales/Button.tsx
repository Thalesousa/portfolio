import { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}

/** Botão com o flip de texto do design system (dois .button__inner). */
export function Button({ href, children, className = "", external, type = "button", disabled, onClick }: ButtonProps) {
  const inner = (
    <>
      <span className="button__inner">{children}</span>
      <span className="button__inner" aria-hidden="true">
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`button ${className}`}
        onClick={onClick}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <button type={type} className={`button ${className}`} disabled={disabled} onClick={onClick}>
      {inner}
    </button>
  );
}
