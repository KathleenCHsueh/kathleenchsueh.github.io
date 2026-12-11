export const routes = {
  root: "/",
  home: "/home",
  portfolio: "/portfolio",
  independentDesigner: "/independent-designer-project",
  veggieEscape: "/veggie-escape",
  fromRoadToRiver: "/from-road-to-river",
  wip: "/wip",
} as const;

export const CONTACT_ID = "contact";
export const CONTACT_HASH = `#${CONTACT_ID}`;
export const contactPath = `${routes.home}${CONTACT_HASH}`;

export const isHomePath = (pathname: string) =>
  pathname === routes.root || pathname === routes.home;
