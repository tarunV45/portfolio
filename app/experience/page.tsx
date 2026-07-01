import type { Metadata } from "next";
import { ContactCta } from "@/components/contact-cta";
import { Container } from "@/components/container";
import { ExperienceCard } from "@/components/experience-card";
import { experiences } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Tarun Vaseekaran's experience across enterprise AI, full-stack developer tooling, and Salesforce engineering.",
};

export default function ExperiencePage() {
  return (
    <main id="main-content">
      <header className="page-hero"><Container><p className="eyebrow">Professional experience</p><h1>Engineering across platforms, products, and operations.</h1><p className="page-intro">My work has moved from enterprise automation to internal developer tooling and AI platform evaluation—always with an emphasis on reliable systems and useful outcomes.</p></Container></header>
      <section className="page-content"><Container><div className="experience-list">{experiences.map((experience, index) => <ExperienceCard key={experience.company} experience={experience} index={index} detailed />)}</div></Container></section>
      <ContactCta />
    </main>
  );
}
