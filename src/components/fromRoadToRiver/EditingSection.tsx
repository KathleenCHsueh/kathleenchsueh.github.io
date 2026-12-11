import { css, cx } from "@styled-system/css";
import Media from "@/components/project/Media";
import { Body, SubHeading } from "@/components/project/Typography";
import { fromRoadToRiver } from "@/data/fromRoadToRiver";
import { bleed, subsection } from "./layout";

const {
  heading,
  video,
  intro,
  screenshots,
  tools,
  detailShots,
  timeline,
  sound,
} = fromRoadToRiver.editing;

const EditingSection = () => (
  <div className={subsection}>
    <SubHeading>{heading}</SubHeading>
    <div
      className={css({
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "20px",
        alignItems: "start",
        lg: { gridTemplateColumns: "634fr 430fr", gap: "18px" },
      })}
    >
      <div className={bleed}>
        <Media
          src={video}
          alt="Video editing walkthrough"
          ratio="16 / 9"
          video
          loop
        />
      </div>
      <Body>{intro}</Body>
    </div>
    <div
      className={cx(
        bleed,
        css({
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "6px",
          lg: { gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" },
        }),
      )}
    >
      {screenshots.map((src, i) => (
        <div
          key={src}
          className={
            i === 2
              ? css({ gridColumn: "span 2", lg: { gridColumn: "auto" } })
              : undefined
          }
        >
          <Media
            src={src}
            alt={`Final Cut Pro editing screenshot ${i + 1}`}
            ratio="350 / 217"
          />
        </div>
      ))}
    </div>
    <Body>{tools}</Body>
    <div
      className={cx(
        bleed,
        css({
          display: "flex",
          flexDirection: "column",
          gap: "6px",
          marginTop: "24px",
          lg: { gap: "12px", marginTop: "40px" },
        }),
      )}
    >
      <div
        className={css({
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "6px",
          lg: { gap: "20px" },
        })}
      >
        {detailShots.map((src, i) => (
          <Media
            key={src}
            src={src}
            alt={`Colour grading and animation screenshot ${i + 1}`}
            ratio="523 / 318"
            loop
          />
        ))}
      </div>
      <Media src={timeline} alt="Final Cut Pro timeline" ratio="1066 / 225" />
    </div>
    <Body>{sound}</Body>
  </div>
);

export default EditingSection;
