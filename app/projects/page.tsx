import type { Metadata } from "next";
import { Container } from "@/components/container";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies in AI retrieval, backend APIs, queues, workers, observability, and developer tooling.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content">
      <header className="page-hero">
        <Container>
          <p className="eyebrow">Selected systems</p>
          <h1>Projects built to be discussed, not just displayed.</h1>
          <p className="page-intro">Detailed engineering case studies covering the problem, system boundaries, implementation choices, measurable outcomes, and what I learned.</p>
        </Container>
      </header>
      <section className="page-content">
        <Container><div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div></Container>
      </section>
    </main>
  );
}
