import { css, cx } from "@styled-system/css";
import CinematographySection from "@/components/fromRoadToRiver/CinematographySection";
import EditingSection from "@/components/fromRoadToRiver/EditingSection";
import InterviewingSection from "@/components/fromRoadToRiver/InterviewingSection";
import { content, majorGap } from "@/components/fromRoadToRiver/layout";
import OverviewSection from "@/components/fromRoadToRiver/OverviewSection";
import StoryWritingSection from "@/components/fromRoadToRiver/StoryWritingSection";
import TakeawaysSection from "@/components/fromRoadToRiver/TakeawaysSection";
import YouTubeEmbed from "@/components/project/YouTubeEmbed";
import ProjectHeader from "@/components/project/ProjectHeader";
import { SectionTitle } from "@/components/project/Typography";
import { fromRoadToRiver } from "@/data/fromRoadToRiver";

const FromRoadToRiver = () => (
  <main
    className={css({ paddingBottom: "120px", lg: { paddingBottom: "200px" } })}
  >
    <ProjectHeader
      title={fromRoadToRiver.title}
      subtitle={fromRoadToRiver.subtitle}
    />
    <div
      className={css({
        width: "100%",
        maxWidth: "1152px",
        marginX: "auto",
        lg: { paddingX: "24px" },
      })}
    >
      <YouTubeEmbed
        id={fromRoadToRiver.trailer}
        title="From Road To River documentary"
        autoplay
      />
    </div>
    <OverviewSection />
    <section className={cx(content, majorGap)}>
      <SectionTitle>Process</SectionTitle>
      <StoryWritingSection />
      <InterviewingSection />
      <CinematographySection />
      <EditingSection />
    </section>
    <TakeawaysSection />
  </main>
);

export default FromRoadToRiver;
