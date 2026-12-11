import type React from "react";
import { css, cx } from "@styled-system/css";

type TextProps = {
  children: React.ReactNode;
  className?: string;
};

const headingBase = css({
  fontFamily: "body",
  color: "primary.text",
  lineHeight: 1.2,
});

export const SectionTitle = ({ children, className }: TextProps) => (
  <h2
    className={cx(
      headingBase,
      css({ fontSize: "20px", textAlign: "center", lg: { fontSize: "llllg" } }),
      className,
    )}
  >
    {children}
  </h2>
);

export const SubHeading = ({
  children,
  className,
  centered,
}: TextProps & { centered?: boolean }) => (
  <h3
    className={cx(
      headingBase,
      css({ fontSize: "22px", lg: { fontSize: "lg" } }),
      centered && css({ textAlign: "center" }),
      className,
    )}
  >
    {children}
  </h3>
);

const bodyBase = css({
  fontFamily: "body",
  color: "primary.text",
  opacity: 0.6,
  paddingX: "27px",
  lg: { paddingX: "0" },
});

const bodySizes = {
  sm: css({
    fontSize: "15px",
    lineHeight: "27px",
    lg: { fontSize: "22px", lineHeight: "40px" },
  }),
  lg: css({
    fontSize: "15px",
    lineHeight: "27px",
    lg: { fontSize: "24px", lineHeight: "46px" },
  }),
};

export const Body = ({
  children,
  className,
  size = "lg",
}: TextProps & { size?: keyof typeof bodySizes }) => (
  <p className={cx(bodyBase, bodySizes[size], className)}>{children}</p>
);

export const Paragraphs = ({
  items,
  size,
  className,
}: {
  items: string[];
  size?: keyof typeof bodySizes;
  className?: string;
}) => (
  <div
    className={cx(
      css({
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        lg: { gap: "40px" },
      }),
      className,
    )}
  >
    {items.map((text) => (
      <Body key={text} size={size}>
        {text}
      </Body>
    ))}
  </div>
);
