import type { Project } from "@/content/types";

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div className={`project-visual ${project.accent} ${compact ? "compact" : ""}`} aria-label={`${project.title} system architecture`}>
      <div className="visual-grid" aria-hidden="true" />
      <div className="visual-title"><span />{project.title} / system flow</div>
      <div className="visual-flow">
        {project.architecture.map((step, index) => (
          <div className="visual-step" key={step.label}>
            <small>0{index + 1}</small>
            <strong>{step.label}</strong>
            {!compact && <span>{step.detail}</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
