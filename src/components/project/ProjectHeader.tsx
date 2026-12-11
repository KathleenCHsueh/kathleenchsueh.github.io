import { css } from "@styled-system/css";

type ProjectHeaderProps = {
  title: string;
  subtitle: string;
};

const ProjectHeader = ({ title, subtitle }: ProjectHeaderProps) => (
  <div
    className={css({
      fontFamily: "body",
      color: "primary.text",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "4em 0",
    })}
  >
    <h1 className={css({ fontSize: "md", lg: { fontSize: "lllg" } })}>
      {title}
    </h1>
    <p
      className={css({
        fontSize: "sm",
        lg: { fontSize: "md" },
        color: "primary.text",
        opacity: 0.6,
      })}
    >
      {subtitle}
    </p>
  </div>
);

export default ProjectHeader;
