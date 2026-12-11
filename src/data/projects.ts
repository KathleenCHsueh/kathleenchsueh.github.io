import { routes } from "@/config/routes";

export type Project = {
  title: string;
  duration: string;
  year: number;
  pageUrl: string;
  thumbnailSrc: string;
  alt: string;
  carouselSrc?: string;
  carouselAlt?: string;
};

export const projects: Project[] = [
  {
    title: "Independent Designer & Maker",
    duration: "2022 - Present",
    year: 2022,
    pageUrl: routes.independentDesigner,
    thumbnailSrc: "/christmas_hero.png",
    alt: "Kathleen at a holiday market with her wool-felted creations",
    carouselSrc: "/independent-works/image3.png",
    carouselAlt: "A dog meeting its wool-felted portrait",
  },
  {
    title: "Veggie Escape",
    duration: "2024",
    year: 2024,
    pageUrl: routes.veggieEscape,
    thumbnailSrc: "/carrot.png",
    alt: "Veggie Escape carrot character riding a shopping cart",
  },
  {
    title: "From Road To River",
    duration: "2026",
    year: 2026,
    pageUrl: routes.fromRoadToRiver,
    thumbnailSrc: "/from-road-to-river/cover.webp",
    alt: "From Road To River documentary title card",
  },
  {
    title: "Graphic Design",
    duration: "2023 - Present",
    year: 2023,
    pageUrl: routes.wip,
    thumbnailSrc: "/robot.png",
    alt: "A glowing CGI robot",
  },
  {
    title: "Animation",
    duration: "2022",
    year: 2022,
    pageUrl: routes.wip,
    thumbnailSrc: "/fish.png",
    alt: "Fish animation frames drawn on a tablet",
  },
];

export const newestProject = projects.reduce((newest, project) =>
  project.year > newest.year ? project : newest,
);

export const carouselImage = (project: Project) =>
  project.carouselSrc
    ? { src: project.carouselSrc, alt: project.carouselAlt ?? project.alt }
    : { src: project.thumbnailSrc, alt: project.alt };
