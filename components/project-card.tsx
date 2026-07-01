import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import type { Project } from "@/content/types";
import { ExternalLink } from "./external-link";
import { ProjectVisual } from "./project-visual";
import { SkillBadge } from "./skill-badge";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} compact />
      <div className="project-card-body">
        <p className="project-number">0{index + 1} / Featured system</p>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p>{project.description}</p>
        <div className="badge-row">{project.stack.slice(0, 5).map((item) => <SkillBadge key={item}>{item}</SkillBadge>)}</div>
        <div className="card-actions">
          <Link href={`/projects/${project.slug}`}>Read case study <ArrowRight size={16} /></Link>
          <ExternalLink href={project.githubUrl} aria-label={`${project.title} source code on GitHub, opens in a new tab`}>
            <Code2 size={16} /> Source
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
