import { css } from "@styled-system/css";
import ProjectCaption from "@/components/project/ProjectCaption";
import ProjectPage from "@/components/project/ProjectPage";
import { veggieEscapeMedia } from "@/data/galleries";

const fullWidthImage = css({
  width: "375px",
  height: "auto",
  sm: { width: "95vw" },
  lg: { width: "1064px" },
});

const storyboardLayouts = [
  css({
    gridArea: "3 / 1 / 4 / 2",
    lg: { gridArea: "1 / 3 / 2 / 4", width: "auto", height: "213px" },
  }),
  css({
    gridArea: "3 / 2 / 4 / 3",
    lg: { gridArea: "2 / 3 / 3 / 4", width: "auto", height: "213px" },
  }),
];

const VeggieEscape = () => (
  <ProjectPage
    title="Veggie Escape"
    subtitle="Original Board Game Design (2024)"
  >
    <img
      className={fullWidthImage}
      src={veggieEscapeMedia.hero}
      alt="Veggie Escape Hero"
    />
    <ProjectCaption width="wide">
      This project explores collaborative game design through the creation of an
      original board game, combining gameplay mechanics, character design, and
      visual storytelling. I led the team from concept to completion while
      shaping the game’s visual identity and promotional media.
    </ProjectCaption>

    <img
      className={fullWidthImage}
      src={veggieEscapeMedia.horizontal}
      alt="Veggie Escape Gallery"
    />
    <ProjectCaption width="wide">
      Designed an original board game including mechanics, rules, and characters
      Led character design and visual direction
    </ProjectCaption>

    <div
      className={css({
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gridTemplateRows: "repeat(2, 1fr)",
        justifyContent: "center",
        alignItems: "center",
        placeItems: "center",
        gap: "10px",
        maxWidth: "1064px",
      })}
    >
      <video
        controls
        autoPlay
        muted
        loop
        playsInline
        className={css({
          width: "100%",
          height: "auto",
          gridArea: "1 / 1 / 3 / 3",
        })}
      >
        <source src={veggieEscapeMedia.trailer} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {veggieEscapeMedia.storyboards.map((src, i) => (
        <img
          key={src}
          src={src}
          alt="Veggie Escape Storyboard"
          className={storyboardLayouts[i]}
        />
      ))}
    </div>
    <ProjectCaption width="wide">
      Produced a promotional video trailer from concept to final cut, leading
      storyboarding, directing on-set filming, and completing post-production
      editing to clearly communicate the project’s theme and visual identity
    </ProjectCaption>
  </ProjectPage>
);

export default VeggieEscape;
