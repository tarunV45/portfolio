import type { Experience } from "./types";

export const experiences: Experience[] = [
  {
    company: "PepsiCo",
    employmentType: "via Insight Global",
    role: "AI Engineer",
    location: "Plano, TX",
    dates: "Mar 2026 — Present",
    summary:
      "Building evaluation and observability foundations for enterprise AI workflows.",
    highlights: [
      "Built a reusable Python evaluation framework for an enterprise RAG chatbot, exercising 70+ tests across faithfulness, relevance, retrieval quality, contract validation, edge cases, and multi-turn conversations.",
      "Integrated Arize-based observability and trace monitoring to surface latency, failure points, and quality metrics across development and release workflows.",
      "Packaged evaluation workflows as a pip-installable tool with YAML-configured suites, structured judge outputs, adaptive loading, and HTML/telemetry reports.",
    ],
  },
  {
    company: "Paycom",
    employmentType: "Internship",
    role: "Software Developer Intern",
    location: "Grapevine, TX",
    dates: "May 2025 — Aug 2025",
    summary:
      "Built internal tooling that made component usage and ownership visible across a large SPA ecosystem.",
    highlights: [
      "Architected a React, Node.js, TypeScript, MySQL, and REST-based analytics platform covering 250+ single-page applications.",
      "Engineered a parallelized batch-processing and parsing pipeline that maintained 4–5× lower tracking latency while processing application metadata at scale.",
      "Implemented LDAP authentication, session management, RBAC, GitLab/Jira integrations, notification workflows, and CI/CD support.",
    ],
  },
  {
    company: "TransUnion",
    role: "Associate Engineer",
    location: "Chennai, India",
    dates: "Jul 2022 — Jul 2024",
    summary:
      "Developed and supported Salesforce automation for enterprise operational workflows.",
    highlights: [
      "Built Salesforce automation with Apex, Lightning Web Components, Flows, and JavaScript to streamline service, compliance, and renewal workflows.",
      "Maintained Apex classes, triggers, and UI components with unit testing, code review, and debugging practices.",
      "Implemented a SOAP integration with Neustar to import 1,000+ external records into Salesforce and automate ingestion across systems.",
    ],
  },
];
