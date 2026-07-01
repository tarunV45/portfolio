import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { Container } from "./container";
import { ExternalLink } from "./external-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <div>
          <Link className="footer-name" href="/">Tarun Vaseekaran</Link>
          <p>Software Engineer · AI platforms & backend systems</p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <ExternalLink href={profile.linkedinUrl}>LinkedIn <ArrowUpRight size={13} /></ExternalLink>
          <ExternalLink href={profile.githubUrl}>GitHub <ArrowUpRight size={13} /></ExternalLink>
        </div>
        <p className="footer-meta">Built with Next.js and TypeScript.</p>
      </Container>
    </footer>
  );
}
