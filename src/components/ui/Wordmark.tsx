import { css } from "@styled-system/css";

type WordmarkProps = {
  as?: "h1" | "h2" | "p";
};

const Wordmark = ({ as: Tag = "h1" }: WordmarkProps) => {
  return (
    <Tag
      className={css({
        fontFamily: "title",
        fontSize: "lg",
        lg: { fontSize: "xlg" },
        lineHeight: 1.2,
        color: "accent.text",
        whiteSpace: "nowrap",
      })}
    >
      Kathleen Hsueh
    </Tag>
  );
};

export default Wordmark;
