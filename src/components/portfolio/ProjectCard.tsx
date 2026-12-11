import { css } from "@styled-system/css";
import { Link } from "react-router-dom";
import FallbackImage from "@/components/ui/FallbackImage";
import type { Project } from "@/data/projects";

type ProjectCardProps = {
  project: Project;
  label?: string;
};

const ProjectCard = ({ project, label }: ProjectCardProps) => (
  <Link
    to={project.pageUrl}
    aria-label={label ? `${label}: ${project.title}` : undefined}
    className={css({
      display: "flex",
      flexDirection: "column",
      width: "100%",
      backgroundColor: "background.blue",
      textDecoration: "none",
      outline: "3px solid transparent",
      outlineOffset: "-3px",
      lg: { outlineOffset: "0" },
      transition: "outline-color 0.2s ease",
      _hover: { outlineColor: "accent.text" },
      _focusVisible: { outlineColor: "accent.text" },
    })}
  >
    <FallbackImage
      src={project.thumbnailSrc}
      alt={project.alt}
      className={css({
        display: "block",
        width: "100%",
        aspectRatio: "1 / 1",
        objectFit: "cover",
      })}
    />
    <div
      className={css({
        height: "110px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: "body",
        color: "primary.text",
        lineHeight: 1.3,
      })}
    >
      {label ? (
        <p className={css({ fontSize: "xmd", lg: { fontSize: "lg" } })}>
          {label}
        </p>
      ) : (
        <>
          <p className={css({ fontSize: "xmd", lg: { fontSize: "lg" } })}>
            {project.title}
          </p>
          <p className={css({ fontSize: "md", lg: { fontSize: "xmd" } })}>
            {project.duration}
          </p>
        </>
      )}
    </div>
  </Link>
);

export default ProjectCard;
