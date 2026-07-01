import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/container";

export default function NotFound() {
  return <main id="main-content" className="not-found"><Container><p className="eyebrow">404 / Route not found</p><h1>Wrong turn.</h1><p>This page is missing, but the engineering work is right where you left it.</p><Link className="button primary" href="/"><ArrowLeft size={17} /> Back home</Link></Container></main>;
}
