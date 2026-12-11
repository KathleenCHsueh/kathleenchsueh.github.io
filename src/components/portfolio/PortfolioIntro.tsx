import { css } from "@styled-system/css";
import { portfolioIntro, portfolioTitle } from "@/data/content";

type PortfolioIntroProps = {
  as?: "h1" | "h2";
};

const PortfolioIntro = ({ as: Heading = "h2" }: PortfolioIntroProps) => (
  <div
    className={css({
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      color: "primary.text",
      fontFamily: "body",
    })}
  >
    <Heading
      className={css({
        fontSize: "lllg",
        lineHeight: 1.2,
        lg: { fontSize: "xlg" },
      })}
    >
      {portfolioTitle}
    </Heading>
    <p
      className={css({
        fontSize: "15px",
        lineHeight: "27px",
        textAlign: "center",
        maxWidth: "275px",
        marginTop: "8px",
        lg: {
          fontSize: "22px",
          lineHeight: "40px",
          maxWidth: "770px",
          marginTop: "24px",
        },
      })}
    >
      {portfolioIntro}
    </p>
  </div>
);

export default PortfolioIntro;
