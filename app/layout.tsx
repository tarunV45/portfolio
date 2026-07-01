import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: "Tarun Vaseekaran | Software Engineer", template: "%s | Tarun Vaseekaran" },
  description: "Software Engineer focused on AI platforms, resilient backend systems, and full-stack developer tools.",
  openGraph: {
    title: "Tarun Vaseekaran | Software Engineer",
    description: "AI platforms, backend systems, and full-stack developer tools.",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
