import type React from "react";
import { cx } from "@styled-system/css";
import { button } from "@styled-system/recipes";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button = ({ className, children, ...props }: ButtonProps) => (
  <button type="button" {...props} className={cx(button(), className)}>
    {children}
  </button>
);

export default Button;
