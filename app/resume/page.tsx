import type { Metadata } from "next";
import { ArrowUpRight, BriefcaseBusiness, Code2, Download, Mail } from "lucide-react";
import { Container } from "@/components/container";
import { ExternalLink } from "@/components/external-link";
import { ExperienceCard } from "@/components/experience-card";
import { education } from "@/content/education";
import { experiences } from "@/content/experience";
import { profile } from "@/content/profile";
import { skillGroups } from "@/content/skills";

export const metadata: Metadata = { title: "Resume", description: "Resume, experience, education, and technical skills for Tarun Vaseekaran." };

export default function ResumePage() {
  return (
    <main id="main-content">
      <header className="page-hero"><Container><p className="eyebrow">Resume</p><h1>Experience at a glance.</h1><p className="page-intro">Download the one-page PDF or review the accessible web summary below.</p></Container></header>
      <section className="page-content"><Container>
        <div className="resume-layout">
          <aside className="resume-panel">
            <p className="eyebrow">PDF resume</p><h2>Tarun Vaseekaran</h2><p>Software Engineer focused on AI platforms, backend systems, and full-stack developer tools.</p>
            <a className="button primary" href={profile.resumeUrl} download><Download size={17} /> Download PDF</a>
            <ExternalLink className="button secondary" href={profile.resumeUrl}>Open in new tab <ArrowUpRight size={15} /></ExternalLink>
            <div className="hero-links" style={{ marginTop: "1.5rem" }}>
              <a href={`mailto:${profile.email}`} aria-label="Email Tarun"><Mail size={16} /> Email</a>
              <ExternalLink href={profile.linkedinUrl} aria-label="LinkedIn profile"><BriefcaseBusiness size={16} /> LinkedIn</ExternalLink>
              <ExternalLink href={profile.githubUrl} aria-label="GitHub profile"><Code2 size={16} /> GitHub</ExternalLink>
            </div>
          </aside>
          <iframe className="resume-preview" src={profile.resumeUrl} title="Tarun Vaseekaran resume PDF preview" />
        </div>
        <div style={{ marginTop: "6rem" }}>
          <div className="section-heading"><p className="eyebrow">Web summary</p><h2>Experience</h2></div>
          <div className="experience-list" style={{ marginTop: "2rem" }}>{experiences.map((experience, index) => <ExperienceCard key={experience.company} experience={experience} index={index} />)}</div>
          <section className="prose-grid"><h2>Education</h2><div className="education-list">{education.map((item) => <article className="education-item" key={item.school}><h3>{item.school}</h3><p>{item.degree}</p><p>{item.dates} · {item.location} · {item.detail}</p></article>)}</div></section>
          <section className="prose-grid"><h2>Technical skills</h2><div className="skills-matrix" style={{ marginTop: 0, gridTemplateColumns: "1fr 1fr" }}>{skillGroups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><p>{group.skills.join(" · ")}</p></div>)}</div></section>
        </div>
      </Container></section>
    </main>
  );
}
