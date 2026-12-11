import { css } from "@styled-system/css";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavSegments from "./NavSegments";
import { useNavSelect } from "./useNavSelect";

const Header = () => {
  const { active, select } = useNavSelect();

  return (
    <header
      className={css({
        position: "sticky",
        top: 0,
        zIndex: 100,
        backgroundColor: "background.dark",
        lg: {
          borderBottom: "2px solid",
          borderColor: "border.subtle",
        },
      })}
    >
      <div
        className={css({
          display: "flex",
          lg: { display: "none" },
          justifyContent: "space-between",
          alignItems: "center",
          height: "70px",
          paddingLeft: "60px",
          paddingRight: "56px",
        })}
      >
        <Logo />
        <MobileMenu active={active} onSelect={select} />
      </div>
      <div
        className={css({
          display: "none",
          lg: { display: "flex" },
          justifyContent: "space-between",
          alignItems: "center",
          height: "96px",
          paddingLeft: "108px",
          paddingRight: "123px",
        })}
      >
        <Logo />
        <NavSegments
          active={active}
          onSelect={select}
          orientation="horizontal"
          size="lg"
        />
      </div>
    </header>
  );
};

export default Header;
