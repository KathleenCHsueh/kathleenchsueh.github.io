import { css } from "@styled-system/css";
import ContactSection from "@/components/home/ContactSection";
import HeroSection from "@/components/home/HeroSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import { CONTACT_ID } from "@/config/routes";
import { useScrollToHash } from "@/hooks/useScrollToHash";

const HomePage = () => {
  useScrollToHash(CONTACT_ID);

  return (
    <main
      className={css({
        display: "flex",
        flexDirection: "column",
        overflowX: "clip",
      })}
    >
      <HeroSection />
      <PortfolioSection />
      <div className={css({ height: "214px", lg: { height: "225px" } })} />
      <ContactSection />
    </main>
  );
};

export default HomePage;
