import { useLocation, useNavigate } from "react-router-dom";
import { getActiveNav, type NavValue } from "@/config/navigation";
import {
  CONTACT_HASH,
  CONTACT_ID,
  contactPath,
  isHomePath,
  routes,
} from "@/config/routes";
import { scrollToElement, scrollToTop } from "@/lib/scroll";

const navPaths: Record<Exclude<NavValue, "contact">, string> = {
  home: routes.home,
  portfolio: routes.portfolio,
};

export const useNavSelect = () => {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const active = getActiveNav(pathname, hash);

  const select = (value: NavValue) => {
    if (value === "contact") {
      if (hash === CONTACT_HASH && isHomePath(pathname)) {
        scrollToElement(CONTACT_ID);
      } else {
        navigate(contactPath);
      }
      return;
    }
    navigate(navPaths[value]);
    scrollToTop();
  };

  return { active, select };
};
