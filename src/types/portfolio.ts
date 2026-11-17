export type WindowId = "about" | "experience" | "projects" | "techstack" | "contact";
export type TabId = "bio" | "about" | "experience" | "projects" | "techstack" | "contact";

export interface BioSpec {
  biosVersion: string;
  name: string;
  title: string;
  experienceSummary: string;
  specialty: string;
  location: string;
  motto: string;
  baudRate: string;
}

export interface AboutDossier {
  summary: string;
  principles: string[];
  education: {
    degree: string;
    institution: string;
    year: string;
  };
  focusAreas: string[];
}

export interface CareerRole {
  id: string;
  title: string;
  company: string;
  period: string;
  location: string;
  summary?: string;
  bullets: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tag: string;
  techStack: string;
  description: string;
  features: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface TechStackCategory {
  category: string;
  skills: {
    name: string;
    detail: string;
  }[];
}

export interface VirtualKey {
  key: string;
  display?: string | React.ReactNode;
  variant?: "cream" | "dark" | "amber";
  widthClass?: string;
  flex?: boolean;
}
