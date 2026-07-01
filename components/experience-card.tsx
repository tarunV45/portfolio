import type { Experience } from "@/content/types";

export function ExperienceCard({ experience, index, detailed = false }: { experience: Experience; index: number; detailed?: boolean }) {
  return (
    <article className="experience-card">
      <div className="experience-marker"><span>0{index + 1}</span></div>
      <div className="experience-main">
        <div className="experience-topline">
          <div><h3>{experience.company}</h3>{experience.employmentType && <span>{experience.employmentType}</span>}</div>
          <p>{experience.dates}</p>
        </div>
        <p className="experience-role">{experience.role} · {experience.location}</p>
        <p className="experience-summary">{experience.summary}</p>
        {detailed && <ul>{experience.highlights.map((item) => <li key={item}>{item}</li>)}</ul>}
      </div>
    </article>
  );
}
