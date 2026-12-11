import { css } from "@styled-system/css";
import Media from "@/components/project/Media";
import { Body, Paragraphs, SubHeading } from "@/components/project/Typography";
import { fromRoadToRiver } from "@/data/fromRoadToRiver";

const { heading, shotList, shotListPages, paragraphs, closing } =
  fromRoadToRiver.storyWriting;

const StoryWritingSection = () => (
  <div
    className={css({
      display: "grid",
      gridTemplateColumns: "1fr",
      gridTemplateAreas: `"heading" "text" "closing" "media"`,
      gap: "24px",
      marginTop: "40px",
      lg: {
        gridTemplateColumns: "410px 1fr",
        gridTemplateRows: "auto 1fr auto",
        gridTemplateAreas: `"media heading" "media text" "closing closing"`,
        columnGap: "45px",
        marginTop: "56px",
      },
    })}
  >
    <SubHeading className={css({ gridArea: "heading" })}>{heading}</SubHeading>
    <div
      className={css({
        gridArea: "media",
        display: "grid",
        gridTemplateColumns: "252fr 78fr",
        gap: "8px",
        lg: {
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        },
      })}
    >
      <Media src={shotList} alt="Shot list document" ratio="410 / 525" />
      <div
        className={css({
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          lg: {
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "12px",
          },
        })}
      >
        {shotListPages.map((src, i) => (
          <Media
            key={src}
            src={src}
            alt={`Shot list page ${i + 1}`}
            ratio="130 / 167"
          />
        ))}
      </div>
    </div>
    <Paragraphs items={paragraphs} className={css({ gridArea: "text" })} />
    <Body className={css({ gridArea: "closing" })}>{closing}</Body>
  </div>
);

export default StoryWritingSection;
