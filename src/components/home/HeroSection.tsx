import { css } from "@styled-system/css";
import { useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import Wordmark from "@/components/ui/Wordmark";
import { contactPath, routes } from "@/config/routes";
import { heroIntro } from "@/data/content";

const HeroSection = () => {
  const navigate = useNavigate();
  return (
    <section
      className={css({
        display: "grid",
        gridTemplateAreas: `"title" "text" "image" "actions"`,
        justifyItems: "center",
        textAlign: "center",
        lg: {
          gridTemplateColumns: "652fr 628fr",
          gridTemplateRows: "auto auto 1fr",
          gridTemplateAreas: `"title image" "text image" "actions image"`,
          justifyItems: "start",
          textAlign: "left",
        },
      })}
    >
      <div
        className={css({
          gridArea: "title",
          marginTop: "40px",
          lg: { marginTop: "88px", paddingLeft: "108px" },
        })}
      >
        <Wordmark />
      </div>
      <p
        className={css({
          gridArea: "text",
          fontFamily: "body",
          color: "primary.text",
          fontSize: "15px",
          lineHeight: "27px",
          maxWidth: "260px",
          marginTop: "20px",
          lg: {
            fontSize: "xmd",
            lineHeight: "40px",
            maxWidth: "calc(475px + 108px)",
            paddingLeft: "108px",
            marginTop: "36px",
          },
        })}
      >
        {heroIntro}
      </p>
      <img
        src="/christmas_hero.png"
        alt="Kathleen at a holiday market with her wool-felted creations"
        className={css({
          gridArea: "image",
          width: "100%",
          aspectRatio: "375 / 361",
          objectFit: "cover",
          marginTop: "70px",
          lg: { aspectRatio: "628 / 606", marginTop: 0 },
        })}
      />
      <div
        className={css({
          gridArea: "actions",
          display: "flex",
          flexDirection: "column",
          gap: "23px",
          marginTop: "55px",
          lg: {
            flexDirection: "row",
            gap: "22px",
            marginTop: "50px",
            paddingLeft: "108px",
            alignSelf: "start",
          },
        })}
      >
        <Button
          className={css({ width: "242px", lg: { width: "195px" } })}
          onClick={() => navigate(contactPath)}
        >
          Get In Touch
        </Button>
        <Button
          className={css({ width: "242px", lg: { width: "195px" } })}
          onClick={() => navigate(routes.portfolio)}
        >
          View Portfolio
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
