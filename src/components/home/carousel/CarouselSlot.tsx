import type React from "react";
import { css } from "@styled-system/css";
import { Link } from "react-router-dom";
import FallbackImage from "@/components/ui/FallbackImage";
import { carouselImage, type Project } from "@/data/projects";

type CarouselSlotProps = {
  project: Project;
  interactive: boolean;
  style: React.CSSProperties;
  onClick: (event: React.MouseEvent) => void;
};

const CarouselSlot = ({
  project,
  interactive,
  style,
  onClick,
}: CarouselSlotProps) => (
  <Link
    to={project.pageUrl}
    draggable={false}
    tabIndex={interactive ? 0 : -1}
    aria-hidden={!interactive}
    aria-label={`${project.title} (${project.duration})`}
    onClick={onClick}
    className={css({
      position: "absolute",
      left: "50%",
      top: "50%",
      display: "block",
      willChange: "transform, clip-path",
      _focusVisible: {
        outline: "none",
        "& img": { filter: "brightness(1.15)" },
      },
      "&:hover img": { filter: "brightness(1.12)" },
    })}
    style={style}
  >
    <FallbackImage
      {...carouselImage(project)}
      draggable={false}
      className={css({
        display: "block",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        pointerEvents: "none",
        transition: "filter 0.2s ease",
      })}
    />
  </Link>
);

export default CarouselSlot;
