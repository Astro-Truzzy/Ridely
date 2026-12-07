import type { ReactNode } from "react";
import { Link } from "react-router-dom";

const primaryClass = "rd-btn rd-btn--primary";
const secondaryClass = "rd-btn rd-btn--secondary";

export function PrimaryButton({
  children,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  return (
    <button type={type} onClick={onClick} className={primaryClass}>
      {children}
    </button>
  );
}

export function PrimaryLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={primaryClass}>
      {children}
    </Link>
  );
}

export function SecondaryLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  return (
    <Link to={to} className={secondaryClass}>
      {children}
    </Link>
  );
}
