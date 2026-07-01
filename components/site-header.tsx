import Link from "next/link";
import { ArrowUpRight, Menu } from "lucide-react";
import { profile } from "@/content/profile";
import { Container } from "./container";
import { ExternalLink } from "./external-link";

const nav = [
  ["Projects", "/projects"],
  ["Experience", "/experience"],
  ["Resume", "/resume"],
  ["Contact", "/contact"],
] as const;

export function SiteHeader() {
  return (
    <header className="site-header">
      <Container className="nav-shell">
        <Link className="brand" href="/" aria-label="Tarun Vaseekaran, home">
          <span>TV</span>
          <strong>Tarun Vaseekaran</strong>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <ExternalLink className="nav-external" href={profile.githubUrl} aria-label="GitHub profile, opens in a new tab">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </ExternalLink>
        </nav>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><Menu size={21} /></summary>
          <nav aria-label="Mobile navigation">
            {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            <ExternalLink href={profile.githubUrl}>GitHub</ExternalLink>
          </nav>
        </details>
      </Container>
    </header>
  );
}
