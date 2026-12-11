import type React from "react";
import { css } from "@styled-system/css";
import ProjectHeader from "./ProjectHeader";

type ProjectPageProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

const ProjectPage = ({ title, subtitle, children }: ProjectPageProps) => (
  <main
    className={css({
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
    })}
  >
    <ProjectHeader title={title} subtitle={subtitle} />
    {children}
  </main>
);

export default ProjectPage;
