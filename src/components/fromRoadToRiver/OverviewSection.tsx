import { css } from "@styled-system/css";
import FallbackImage from "@/components/ui/FallbackImage";
import { Body, SubHeading } from "@/components/project/Typography";
import { fromRoadToRiver } from "@/data/fromRoadToRiver";
import { content } from "./layout";

const { overview, context, tools } = fromRoadToRiver;

const OverviewSection = () => (
  <section className={content}>
    <SubHeading
      centered
      className={css({ marginTop: "40px", lg: { marginTop: "52px" } })}
    >
      Project Overview
    </SubHeading>
    <Body
      size="lg"
      className={css({ marginTop: "20px", lg: { marginTop: "30px" } })}
    >
      {overview}
    </Body>

    <div
      className={css({
        display: "grid",
        gridTemplateColumns: "1fr",
        gridTemplateAreas: '"heading" "context" "tools"',
        marginTop: "64px",
        lg: {
          gridTemplateColumns: "1fr auto",
          gridTemplateAreas: '"heading heading" "context tools"',
          columnGap: "80px",
          marginTop: "110px",
        },
      })}
    >
      <SubHeading className={css({ gridArea: "heading" })}>
        Context, Skills & Tools:
      </SubHeading>
      <div
        className={css({
          gridArea: "context",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginTop: "20px",
          lg: { gap: "40px", marginTop: "30px" },
        })}
      >
        {context.map((line) => (
          <Body key={line} size="lg">
            {line}
          </Body>
        ))}
      </div>
      <div
        className={css({
          gridArea: "tools",
          marginTop: "32px",
          lg: { marginTop: "30px" },
        })}
      >
        <Body size="lg">Tools:</Body>
        <ul
          className={css({
            display: "flex",
            gap: "60px",
            marginTop: "16px",
            paddingX: "30px",
            lg: { gap: "52px", marginTop: "16px", paddingX: "0" },
          })}
        >
          {tools.map((tool) => (
            <li
              key={tool.name}
              className={css({
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "12px",
              })}
            >
              <FallbackImage
                src={tool.icon}
                alt={`${tool.name} icon`}
                className={css({
                  width: "100px",
                  height: "100px",
                  borderRadius: "22%",
                  objectFit: "cover",
                  lg: { width: "115px", height: "115px" },
                })}
              />
              <span
                className={css({
                  fontFamily: "body",
                  color: "primary.text",
                  opacity: 0.6,
                  fontSize: "15px",
                  lg: { fontSize: "24px" },
                })}
              >
                {tool.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default OverviewSection;
