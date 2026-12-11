import { css } from "@styled-system/css";
import { Link } from "react-router-dom";
import { routes } from "@/config/routes";
import { scrollToTop } from "@/lib/scroll";

const Logo = () => (
  <Link
    to={routes.home}
    onClick={scrollToTop}
    className={css({
      fontFamily: "body",
      fontSize: "22px",
      lg: { fontSize: "llllg" },
      lineHeight: 1,
      color: "primary.text",
      textDecoration: "none",
    })}
  >
    Kathleen H.
  </Link>
);

export default Logo;
