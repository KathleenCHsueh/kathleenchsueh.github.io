import { css, cx } from "@styled-system/css";
import Media from "@/components/project/Media";
import {
  Body,
  Paragraphs,
  SectionTitle,
} from "@/components/project/Typography";
import { fromRoadToRiver } from "@/data/fromRoadToRiver";
import { bleed, content, majorGap } from "./layout";

const { image, lead, paragraphs } = fromRoadToRiver.takeaways;

const TakeawaysSection = () => (
  <section className={cx(content, majorGap)}>
    <SectionTitle>Takeaways</SectionTitle>
    <div
      className={css({
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: "20px",
        alignItems: "start",
        marginTop: "24px",
        lg: { gridTemplateColumns: "523fr 541fr", marginTop: "12px" },
      })}
    >
      <div className={bleed}>
        <Media
          src={image}
          alt="Kathleen filming by the river"
          ratio="523 / 293"
        />
      </div>
      <Body>{lead}</Body>
    </div>
    <Paragraphs
      items={paragraphs}
      className={css({ marginTop: "24px", lg: { marginTop: "20px" } })}
    />
  </section>
);

export default TakeawaysSection;
