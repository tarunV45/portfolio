import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { Container } from "@/components/container";
import { ExternalLink } from "@/components/external-link";
import { ProjectVisual } from "@/components/project-visual";
import { SkillBadge } from "@/components/skill-badge";
import { getProject, projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return { title: project.title, description: project.description };
}

function DetailSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="prose-grid"><h2>{title}</h2><div className="prose-body">{children}</div></section>;
}

export default async function ProjectDetailPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return (
    <main id="main-content">
      <header className="page-hero">
        <Container>
          <div className="breadcrumbs"><Link href="/projects">Projects</Link><span>/</span><span>{project.title}</span></div>
          <p className="eyebrow">Engineering case study</p>
          <h1>{project.title}</h1>
          <p className="page-intro">{project.subtitle}. {project.description}</p>
          <div className="project-detail-actions">
            <ExternalLink className="button primary" href={project.githubUrl}><Code2 size={17} /> View source <ArrowUpRight size={15} /></ExternalLink>
            <Link className="button secondary" href="/projects"><ArrowLeft size={17} /> All projects</Link>
          </div>
        </Container>
      </header>
      <article className="page-content">
        <Container>
          <div className="detail-visual"><ProjectVisual project={project} /></div>
          <DetailSection title="The problem"><p>{project.problem}</p></DetailSection>
          <DetailSection title="The approach"><p>{project.solution}</p></DetailSection>
          <DetailSection title="System architecture">
            <ol>{project.architecture.map((step) => <li key={step.label}><strong>{step.label}:</strong> {step.detail}</li>)}</ol>
          </DetailSection>
          <DetailSection title="Technical decisions"><ul>{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></DetailSection>
          <DetailSection title="Impact & outcomes"><ul>{project.outcomes.map((item) => <li key={item}>{item}</li>)}</ul></DetailSection>
          <DetailSection title="Stack"><div className="detail-stack">{project.stack.map((item) => <SkillBadge key={item}>{item}</SkillBadge>)}</div></DetailSection>
          <DetailSection title="What I learned"><div className="detail-stack">{project.learnings.map((item) => <SkillBadge key={item}>{item}</SkillBadge>)}</div></DetailSection>
        </Container>
      </article>
      <ContactCta />
    </main>
  );
}
