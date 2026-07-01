import Link from "next/link";
import { ArrowDown, ArrowRight, FileText } from "lucide-react";
import { ContactCta } from "@/components/contact-cta";
import { Container } from "@/components/container";
import { ExperienceCard } from "@/components/experience-card";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero">
        <Container>
          <div className="hero-status"><span className="status-dot" />{profile.availability}</div>
          <div className="hero-content">
            <div>
              <p className="eyebrow">{profile.eyebrow}</p>
              <h1>Hi, I&apos;m Tarun. I build software that makes complex systems easier to use.</h1>
              <p className="hero-copy">{profile.summary}</p>
              <div className="hero-actions">
                <Link className="button primary" href="/projects">Explore my work <ArrowRight size={17} /></Link>
                <Link className="button secondary" href="/resume"><FileText size={17} /> View resume</Link>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#experience"><ArrowDown size={17} /> Experience</a>
        </Container>
      </section>

      <section className="section muted-section" id="experience">
        <Container>
          <div className="section-title-row">
            <SectionHeading eyebrow="Experience" title="From enterprise workflows to AI platforms." intro="My software engineering journey has grown from Salesforce automation at TransUnion, to full-stack web development at Paycom, and now to building evaluation and observability frameworks for enterprise AI systems at PepsiCo." />
            <Link className="text-link" href="/experience">Full experience <ArrowRight size={15} /></Link>
          </div>
          <div className="experience-list">{experiences.map((experience, index) => <ExperienceCard key={experience.company} experience={experience} index={index} />)}</div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="section-title-row">
            <SectionHeading eyebrow="Selected work" title="Systems with substance." intro="Two projects that show how I think about retrieval quality, background processing, APIs, and resilient data flows." />
            <Link className="text-link" href="/projects">All projects <ArrowRight size={15} /></Link>
          </div>
          <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
        </Container>
      </section>

      <section className="section skills-section">
        <Container>
          <h2 className="visually-hidden">Technologies and engineering tools</h2>
          <div className="toolkit-panel">
            <div className="toolkit-header">
              <div><p className="eyebrow">Technical toolkit</p><strong>Tools I work with</strong></div>
              <div className="toolkit-count"><span>05</span><small>Core disciplines</small></div>
            </div>
            <div className="toolkit-grid">{skillGroups.map((group, groupIndex) => <article className="toolkit-card" key={group.title}><div className="toolkit-card-heading"><span>0{groupIndex + 1}</span><h3>{group.title}</h3></div><div className="toolkit-tools">{group.skills.map((skill) => <span className="toolkit-tool" key={skill}><i aria-hidden="true" />{skill}</span>)}</div></article>)}</div>
          </div>
        </Container>
      </section>
      <ContactCta />
    </main>
  );
}
