import { css, cx } from "@styled-system/css";
import Media from "@/components/project/Media";
import { Body, SubHeading } from "@/components/project/Typography";
import { fromRoadToRiver } from "@/data/fromRoadToRiver";
import { bleed, subsection } from "./layout";

const { heading, video, sideShots, intro, locations, outro } =
  fromRoadToRiver.cinematography;

const mobileOrder = [
  css({ order: 3, lg: { order: 0 } }),
  css({ order: 1, lg: { order: 0 } }),
  css({ order: 4, lg: { order: 0 } }),
  css({ order: 0, lg: { order: 0 } }),
  css({ order: 5, lg: { order: 0 } }),
  css({ order: 2, lg: { order: 0 } }),
];

const CinematographySection = () => (
  <div className={subsection}>
    <SubHeading>{heading}</SubHeading>
    <div
      className={cx(
        bleed,
        css({
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "10px",
          lg: { gridTemplateColumns: "708fr 346fr" },
        }),
      )}
    >
      <Media src={video} alt="Cinematography reel" ratio="16 / 9" video loop />
      <div
        className={css({
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "10px",
          lg: { gridTemplateColumns: "1fr" },
        })}
      >
        {sideShots.map((src, i) => (
          <Media
            key={src}
            src={src}
            alt={`Film still ${i + 1}`}
            ratio="16 / 9"
          />
        ))}
      </div>
    </div>
    <Body>{intro}</Body>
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
      {locations.map((src, i) => (
        <div key={src} className={mobileOrder[i]}>
          <Media src={src} alt={`Filming location ${i + 1}`} ratio="16 / 9" />
        </div>
      ))}
    </div>
    <Body>{outro}</Body>
  </div>
);

export default CinematographySection;
