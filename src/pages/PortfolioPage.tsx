import { css } from "@styled-system/css";
import PortfolioIntro from "@/components/portfolio/PortfolioIntro";
import ProjectCard from "@/components/portfolio/ProjectCard";
import { newestProject, projects } from "@/data/projects";

const PortfolioPage = () => (
  <main
    className={css({
      paddingTop: "40px",
      paddingBottom: "120px",
      lg: { paddingTop: "110px", paddingBottom: "200px" },
    })}
  >
    <PortfolioIntro as="h1" />
    <div
      className={css({
        display: "grid",
        gridTemplateColumns: "1fr",
        rowGap: "27px",
        marginTop: "60px",
        lg: {
          gridTemplateColumns: "repeat(2, 522px)",
          justifyContent: "center",
          columnGap: "23px",
          rowGap: "36px",
          marginTop: "100px",
        },
      })}
    >
      <ProjectCard project={newestProject} label="New" />
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </div>
  </main>
);

export default PortfolioPage;
