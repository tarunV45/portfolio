import type { Project } from "./types";

export const projects: Project[] = [
  {
    slug: "incidentiq",
    title: "IncidentIQ",
    subtitle: "AI-powered incident response assistant",
    description:
      "A retrieval-augmented system that turns past incidents and runbooks into grounded, source-backed resolution guidance.",
    problem:
      "When systems fail, responders lose critical time searching fragmented incident notes, runbooks, and resolution history. Generic chatbot answers are fast, but difficult to trust during a real outage.",
    solution:
      "IncidentIQ separates the document write path from the latency-sensitive query path. It ingests incident knowledge into a persistent vector store, retrieves semantically relevant evidence, then generates a low-temperature response with its sources and timing metrics attached.",
    architecture: [
      { label: "Ingest", detail: "FastAPI validates incident documents and metadata." },
      { label: "Chunk", detail: "Recursive splitting preserves semantic boundaries and overlap." },
      { label: "Embed", detail: "Ollama creates search-document vectors with deterministic IDs." },
      { label: "Retrieve", detail: "ChromaDB performs cosine search and filters weak matches." },
      { label: "Answer", detail: "The LLM returns grounded guidance, sources, and latency metrics." },
    ],
    stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Ollama", "Docker", "Pydantic"],
    highlights: [
      "Designed independent ingestion and query services so each path can be optimized and monitored separately.",
      "Created deterministic chunk identifiers and upsert semantics to make repeated ingestion idempotent.",
      "Used distinct query and document embedding prefixes, cosine similarity thresholds, and source attribution to improve retrieval trust.",
      "Exposed retrieval and generation latency alongside every response for production-minded observability.",
    ],
    outcomes: [
      "Evaluated 40+ incident queries spanning metric retrieval, reranking, context management, and faithfulness/relevance checks.",
      "Achieved an average faithfulness score above 0.85 in the project evaluation set.",
      "Demonstrates an end-to-end RAG workflow rather than a prompt-only AI prototype.",
    ],
    learnings: ["RAG system boundaries", "Retrieval quality", "Idempotent ingestion", "Grounded generation", "LLM observability"],
    githubUrl: "https://github.com/tarunV45/IncidentIQ",
    featured: true,
    accent: "blue",
  },
  {
    slug: "risk-radar",
    title: "Risk Radar",
    subtitle: "Dependency risk scanning platform",
    description:
      "A queue-backed backend platform that scans JavaScript repositories and turns package metadata into explainable dependency risk scores.",
    problem:
      "Dependency health becomes difficult to reason about across growing JavaScript codebases. Synchronous scans block request paths, while raw version lists do little to help teams prioritize upgrades.",
    solution:
      "Risk Radar models scans as asynchronous jobs. A Fastify API persists scan requests, BullMQ dispatches work through Redis, and workers parse lockfiles, fetch npm metadata concurrently, compute explainable scores, and store results for a Next.js dashboard.",
    architecture: [
      { label: "Request", detail: "Fastify validates repositories and creates queued scans." },
      { label: "Queue", detail: "BullMQ and Redis decouple API traffic from scan work." },
      { label: "Parse", detail: "Workers read npm v2 lockfiles and direct dependency ranges." },
      { label: "Score", detail: "Semver and deprecation signals produce flags and 0–100 risk." },
      { label: "Persist", detail: "Prisma/PostgreSQL stores repositories, scans, packages, and results." },
    ],
    stack: ["TypeScript", "Next.js", "Fastify", "BullMQ", "Redis", "Prisma", "PostgreSQL", "Docker"],
    highlights: [
      "Structured the codebase as a monorepo with separate web, API, worker, core scoring, and database packages.",
      "Implemented queue retry handling and API-worker separation for resilient background processing.",
      "Fetched npm registry metadata with eight concurrent workers while retaining results when upstream metadata is unavailable.",
      "Designed indexed relational models for repositories, scan lifecycle, packages, dependency versions, flags, and risk scores.",
    ],
    outcomes: [
      "Reduced scan time by roughly 40% through concurrent package-metadata analysis.",
      "Turns version drift, prerelease status, and deprecation into transparent, prioritizable flags.",
      "Demonstrates backend system design across queues, workers, APIs, data modeling, and a web interface.",
    ],
    learnings: ["Asynchronous job systems", "Worker concurrency", "Relational modeling", "Semver analysis", "Graceful degradation"],
    githubUrl: "https://github.com/tarunV45/Risk-Radar",
    featured: true,
    accent: "amber",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
