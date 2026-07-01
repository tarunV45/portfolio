import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Download, Mail } from "lucide-react";
import { Container } from "@/components/container";
import { ExternalLink } from "@/components/external-link";
import { profile } from "@/content/profile";

export const metadata: Metadata = { title: "Contact", description: "Contact Tarun Vaseekaran about software engineering opportunities." };

export default function ContactPage() {
  return (
    <main id="main-content">
      <header className="page-hero"><Container><p className="eyebrow">Get in touch</p><h1>Let&apos;s talk about the system you&apos;re building.</h1><p className="page-intro">{profile.availability} Email is the fastest way to reach me.</p></Container></header>
      <section className="page-content"><Container className="contact-grid">
        <div><p className="eyebrow">Direct contact</p><h2 style={{ fontFamily: "var(--font-serif)", fontSize: "2.8rem", lineHeight: 1.05, fontWeight: 500 }}>I&apos;m interested in teams solving meaningful technical problems with thoughtful engineering.</h2><p style={{ color: "var(--ink-soft)", maxWidth: 620 }}>Whether the challenge is an AI workflow that needs evaluation, a backend service that needs to scale, or a developer tool that removes friction, I&apos;d be glad to hear about it.</p><a className="button primary" href={`mailto:${profile.email}`} style={{ marginTop: "1rem" }}><Mail size={17} /> {profile.email}</a></div>
        <div>
          <div className="contact-card"><small>Professional network</small><ExternalLink href={profile.linkedinUrl}><span><BriefcaseBusiness size={18} /> LinkedIn</span><ArrowUpRight size={17} /></ExternalLink></div>
          <div className="contact-card"><small>Code & projects</small><ExternalLink href={profile.githubUrl}><span><Code2 size={18} /> GitHub</span><ArrowUpRight size={17} /></ExternalLink></div>
          <div className="contact-card"><small>Background</small><a href={profile.resumeUrl} download><span><Download size={18} /> Download resume</span><ArrowRight size={17} /></a></div>
          <div className="contact-card"><small>Case studies</small><Link href="/projects"><span>Explore projects</span><ArrowRight size={17} /></Link></div>
        </div>
      </Container></section>
    </main>
  );
}
