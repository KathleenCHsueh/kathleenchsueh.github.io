import { CONTACT_HASH, isHomePath, routes } from "./routes";

export type NavValue = "home" | "portfolio" | "contact";

export type NavItem = {
  label: string;
  value: NavValue;
};

export const navItems: NavItem[] = [
  { label: "Home", value: "home" },
  { label: "Portfolio", value: "portfolio" },
  { label: "Contact", value: "contact" },
];

const portfolioPaths: string[] = [
  routes.portfolio,
  routes.independentDesigner,
  routes.veggieEscape,
  routes.fromRoadToRiver,
  routes.wip,
];

export const getActiveNav = (
  pathname: string,
  hash: string,
): NavValue | null => {
  if (hash === CONTACT_HASH) return "contact";
  if (portfolioPaths.includes(pathname)) return "portfolio";
  if (isHomePath(pathname)) return "home";
  return null;
};
