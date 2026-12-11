import { css } from "@styled-system/css";

export const content = css({
  width: "100%",
  maxWidth: "1112px",
  marginX: "auto",
  paddingX: "18px",
  lg: { paddingX: "24px" },
});

export const bleed = css({
  marginX: "-18px",
  lg: { marginX: "0" },
});

export const subsection = css({
  display: "flex",
  flexDirection: "column",
  gap: "20px",
  marginTop: "72px",
  lg: { gap: "24px", marginTop: "100px" },
});

export const majorGap = css({
  marginTop: "120px",
  lg: { marginTop: "240px" },
});
