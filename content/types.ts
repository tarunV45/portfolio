export type Profile = {
  name: string;
  eyebrow: string;
  title: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  summary: string;
  availability: string;
};

export type Experience = {
  company: string;
  employmentType?: string;
  role: string;
  location: string;
  dates: string;
  summary: string;
  highlights: string[];
};

export type Education = {
  school: string;
  degree: string;
  location: string;
  dates: string;
  detail: string;
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type ArchitectureStep = {
  label: string;
  detail: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  problem: string;
  solution: string;
  architecture: ArchitectureStep[];
  stack: string[];
  highlights: string[];
  outcomes: string[];
  learnings: string[];
  githubUrl: string;
  featured: boolean;
  accent: "blue" | "amber";
};
