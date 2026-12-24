import type { AccentColor } from "./portfolio";

export interface ApiProject {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  featured?: boolean;
  techStack: string[];
  githubLink: string;
  liveLink?: string;
  features?: string[];
  roles?: string[];
  architecture?: string;
  authentication?: string;
  security?: string | string[];
  database?: string[];
  apiFeatures?: string[];
  additionalServices?: string[];
  contestWorkflow?: string;
  payment?: string;
  analytics?: string;
  challenges?: string[];
  futureImprovements?: string[];
}

export interface ApiProjectCategory {
  id: string;
  label: string;
  accentColor: AccentColor;
  projects: ApiProject[];
}

export interface ApiSkill {
  id: string;
  icon: string;
  label: string;
  color: string;
  desc: string;
  category: "frontend" | "backend" | "tools";
}

export interface ApiExperience {
  id: string;
  joinDate: string;
  endDate?: string;
  role: string;
  organization: string;
  description: string;
  current: boolean;
}

export interface ApiEducation {
  id: string;
  level: string;
  institution: string;
  board: string;
  year: string;
  gpa?: string;
  status?: string;
}
