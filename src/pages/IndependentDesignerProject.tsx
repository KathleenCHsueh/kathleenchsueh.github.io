import { css, cx } from "@styled-system/css";
import ProjectCaption from "@/components/project/ProjectCaption";
import ProjectPage from "@/components/project/ProjectPage";
import { designGallery, woolGallery } from "@/data/galleries";

const introText =
  "I create handmade wool-felted pieces and customized hand painted poster signs inspired by pets, characters, and little moments that matter. Each piece begins with a conversation I love listening to stories, sketching ideas, and turning them into something warm, personal, and one-of-a-kind. I share my work online and at small local markets, where I enjoy meeting people face-to-face and connecting through handmade art. Whether it's a felted pet portrait or a custom poster, my goal is always the same: to make something thoughtful, cozy, and made just for you.";

const smallTile = css({
  width: "182px",
  height: "182px",
  objectFit: "fill",
  sm: { width: "45vw", height: "auto" },
});

const designTileLayouts = [
  css({
    maxWidth: "374px",
    gridArea: "1 / 1 / 2 / 3",
    sm: { maxWidth: "90vw" },
    lg: { maxWidth: "100%", maxHeight: "343px", gridArea: "1 / 1 / 2 / 3" },
  }),
  cx(
    smallTile,
    css({
      gridArea: "2 / 1 / 3 / 2",
      lg: {
        width: "100%",
        height: "343px",
        objectFit: "contain",
        gridArea: "1 / 3 / 2 / 4",
      },
    }),
  ),
  cx(
    smallTile,
    css({
      gridArea: "2 / 2 / 3 / 3",
      lg: { height: "389px", width: "331px", gridArea: "2 / 1 / 3 / 2" },
    }),
  ),
  cx(
    smallTile,
    css({
      gridArea: "3 / 1 / 4 / 2",
      lg: { height: "389px", width: "331px", gridArea: "2 / 2 / 3 / 3" },
    }),
  ),
  cx(
    smallTile,
    css({
      gridArea: "3 / 2 / 4 / 3",
      lg: { height: "389px", width: "355px", gridArea: "2 / 3 / 3 / 4" },
    }),
  ),
];

const IndependentDesignerProject = () => (
  <ProjectPage
    title="Independent Designer Project"
    subtitle="Self-Employed (2022 - Present)"
  >
    <div
      className={css({
        marginBottom: "6em",
        display: "grid",
        gridTemplateColumns: "1fr",
        gridTemplateRows: "auto auto",
        justifyItems: "center",
        gap: "2em",
        lg: {
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr",
          alignItems: "center",
          justifyItems: "center",
          maxWidth: "1042px",
          gap: "0",
        },
      })}
    >
      <img
        src="/christmas_hero.png"
        alt="Independent Designer Project"
        className={css({
          width: "100%",
          maxWidth: "523px",
          height: "auto",
          objectFit: "contain",
        })}
      />
      <p
        className={css({
          fontFamily: "body",
          color: "primary.text",
          fontSize: "sm",
          textAlign: "center",
          maxWidth: "283px",
          lineHeight: "2em",
          lg: {
            textAlign: "left",
            maxWidth: "454px",
            fontSize: "md",
            lineHeight: "1.75em",
          },
        })}
      >
        {introText}
      </p>
    </div>

    <section className={css({ marginBottom: "6em" })}>
      <div
        className={css({
          display: "grid",
          gridTemplateRows: "repeat(4, 181px)",
          gridTemplateColumns: "repeat(2, 181px)",
          sm: {
            gridTemplateRows: "repeat(4, 1fr)",
            gridTemplateColumns: "repeat(2, 1fr)",
          },
          lg: {
            gridTemplateRows: "1fr 1fr",
            gridTemplateColumns: "repeat(4, 253px)",
          },
          gap: "10px",
          justifyContent: "center",
          alignItems: "center",
          placeItems: "center",
        })}
      >
        {woolGallery.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Wool-felted piece ${i + 1}`}
            className={css({
              width: "181px",
              height: "181px",
              sm: { width: "45vw", height: "auto" },
            })}
          />
        ))}
      </div>
      <ProjectCaption>
        Create custom wool-felted pieces inspired by pets and original
        characters, made by hand with care and attention to detail
      </ProjectCaption>
    </section>

    <section>
      <div
        className={css({
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gridTemplateRows: "repeat(3, 1fr)",
          gridColumnGap: "10px",
          gridRowGap: "10px",
          alignItems: "center",
          justifyItems: "center",
          lg: {
            gridTemplateColumns: "repeat(3, 1fr)",
            gridTemplateRows: "repeat(2, 1fr)",
            gridColumnGap: "0px",
            gridRowGap: "0px",
            width: "1064px",
            justifyItems: "baseline",
          },
        })}
      >
        {designGallery.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`Custom design ${i + 1}`}
            className={designTileLayouts[i]}
          />
        ))}
      </div>
      <ProjectCaption>
        Work closely with clients to understand their stories, preferences, and
        ideas, translating them into one-of-a-kind felt creations Share sketches
        and visual mockups with clients to ensure each piece feels personal and
        meaningful
      </ProjectCaption>
    </section>
  </ProjectPage>
);

export default IndependentDesignerProject;
