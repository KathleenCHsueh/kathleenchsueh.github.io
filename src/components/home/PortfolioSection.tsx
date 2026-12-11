import { css } from "@styled-system/css";
import { useNavigate } from "react-router-dom";
import PortfolioIntro from "@/components/portfolio/PortfolioIntro";
import Button from "@/components/ui/Button";
import { routes } from "@/config/routes";
import ProjectCarousel from "./carousel/ProjectCarousel";

const PortfolioSection = () => {
  const navigate = useNavigate();
  return (
    <section
      className={css({
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop: "78px",
        lg: { marginTop: "195px" },
      })}
    >
      <PortfolioIntro />

      <div
        className={css({
          width: "100%",
          marginTop: "62px",
          lg: { marginTop: "64px" },
        })}
      >
        <ProjectCarousel />
      </div>

      <Button
        className={css({
          width: "234px",
          marginTop: "73px",
          lg: { width: "322px", marginTop: "61px" },
        })}
        onClick={() => navigate(routes.portfolio)}
      >
        View Portfolio
      </Button>
    </section>
  );
};

export default PortfolioSection;
