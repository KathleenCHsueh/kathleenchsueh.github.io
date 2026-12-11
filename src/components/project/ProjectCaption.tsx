import type React from "react";
import { css, cx } from "@styled-system/css";

type ProjectCaptionProps = {
  children: React.ReactNode;
  width?: "narrow" | "wide";
};

const base = css({
  fontFamily: "body",
  fontSize: "sm",
  sm: { fontSize: "md" },
  color: "primary.text",
  opacity: 0.6,
  display: "flex",
  justifyContent: "center",
  textAlign: "center",
  margin: "1em auto",
});

const widths = {
  narrow: css({ maxWidth: "846px", padding: "2em" }),
  wide: css({ maxWidth: "1064px", paddingBottom: "2em" }),
};

const ProjectCaption = ({
  children,
  width = "narrow",
}: ProjectCaptionProps) => (
  <p className={cx(base, widths[width])}>{children}</p>
);

export default ProjectCaption;
