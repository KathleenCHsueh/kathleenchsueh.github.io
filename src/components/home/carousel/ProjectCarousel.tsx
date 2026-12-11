import { css } from "@styled-system/css";
import { projects } from "@/data/projects";
import { useElementWidth } from "@/hooks/useElementWidth";
import { mod } from "@/lib/math";
import { prefersReducedMotion } from "@/lib/motion";
import CarouselSlot from "./CarouselSlot";
import { getGeometry, slotStyle } from "./geometry";
import { useCarouselDrag } from "./useCarouselDrag";

const VISIBLE_RANGE = 3;
const DURATION_MS = 650;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const projectAt = (slot: number) => projects[mod(slot, projects.length)];

const slotTransition = (dragging: boolean) => {
  if (dragging) return "none";
  const duration = prefersReducedMotion() ? 0 : DURATION_MS;
  return `transform ${duration}ms ${EASE}, clip-path ${duration}ms ${EASE}, opacity ${duration * 0.6}ms ease`;
};

const ProjectCarousel = () => {
  const [containerRef, width] = useElementWidth<HTMLDivElement>();
  const geometry = getGeometry(width);
  const { position, dragging, go, handlers, preventClickAfterDrag } =
    useCarouselDrag(geometry.dragStep);

  const index = Math.round(position);
  const current = projectAt(index);
  const transition = slotTransition(dragging);

  const slots = [];
  for (
    let slot = Math.floor(position) - VISIBLE_RANGE;
    slot <= Math.ceil(position) + VISIBLE_RANGE;
    slot++
  ) {
    slots.push(
      <CarouselSlot
        key={slot}
        project={projectAt(slot)}
        interactive={Math.abs(slot - index) <= 1}
        style={{ ...slotStyle(slot - position, geometry), transition }}
        onClick={preventClickAfterDrag}
      />,
    );
  }

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured projects"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(-1);
        if (event.key === "ArrowRight") go(1);
      }}
      {...handlers}
      className={css({
        position: "relative",
        width: "100%",
        overflow: "hidden",
        touchAction: "pan-y",
        userSelect: "none",
        WebkitTapHighlightColor: "transparent",
        cursor: "grab",
        _active: { cursor: "grabbing" },
      })}
      style={{ height: geometry.height }}
    >
      <div
        aria-hidden
        className={css({
          position: "absolute",
          backgroundColor: "background.purple",
        })}
        style={geometry.band}
      />
      {width > 0 && slots}
      <p aria-live="polite" className={css({ srOnly: true })}>
        {current.title}, {mod(index, projects.length) + 1} of {projects.length}
      </p>
    </div>
  );
};

export default ProjectCarousel;
