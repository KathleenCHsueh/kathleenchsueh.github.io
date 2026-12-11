import { css, cx } from "@styled-system/css";
import Media from "@/components/project/Media";
import YouTubeEmbed from "@/components/project/YouTubeEmbed";
import { Paragraphs, SubHeading } from "@/components/project/Typography";
import { fromRoadToRiver } from "@/data/fromRoadToRiver";
import { bleed, subsection } from "./layout";

const { heading, video, still, sketch, paragraphs } =
  fromRoadToRiver.interviewing;

const InterviewingSection = () => (
  <div className={subsection}>
    <SubHeading>{heading}</SubHeading>
    <div className={cx(bleed, css({ lg: { width: "81.5%" } }))}>
      <YouTubeEmbed id={video} title="Interview rough cut" />
    </div>
    <div
      className={cx(
        bleed,
        css({
          display: "grid",
          gridTemplateColumns: "546fr 507fr",
          gap: "10px",
          lg: { gap: "15px" },
        }),
      )}
    >
      <Media src={still} alt="Interview with Tim Rodgers" ratio="546 / 306" />
      <Media src={sketch} alt="Interview storyboard sketch" ratio="507 / 306" />
    </div>
    <Paragraphs items={paragraphs} />
  </div>
);

export default InterviewingSection;
