import Link from "next/link";
import { ArrowRight, ArrowUpRight, FileText, Mail } from "lucide-react";
import { profile } from "@/content/profile";
import { Container } from "./container";
import { ExternalLink } from "./external-link";

export function ContactCta() {
  return (
    <section className="contact-band">
      <Container className="contact-band-inner">
        <div>
          <p className="eyebrow">Let&apos;s build something useful</p>
          <h2>Looking for an engineer who can connect AI ideas to production systems?</h2>
        </div>
        <div className="contact-actions">
          <a className="button primary" href={`mailto:${profile.email}`}><Mail size={17} /> Email Tarun</a>
          <Link className="button secondary" href="/resume"><FileText size={17} /> View resume</Link>
          <ExternalLink className="text-link light" href={profile.linkedinUrl}>LinkedIn <ArrowUpRight size={15} /></ExternalLink>
          <Link className="text-link light" href="/contact">Contact details <ArrowRight size={15} /></Link>
        </div>
      </Container>
    </section>
  );
}
