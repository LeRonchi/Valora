import type { ReactNode } from "react";
import { Link } from "react-router-dom";

import { buttonClasses, type ButtonVariant } from "./button-styles";

type ButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  to?: string;
};

export function Button({ children, variant = "gold", className, to }: ButtonProps) {
  const classes = buttonClasses(variant, className);

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes}>
      {children}
    </button>
  );
}