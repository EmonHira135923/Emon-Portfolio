export type AccentColor = "cyan" | "purple" | "green" | "amber" | "pink";

export interface Project {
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
  detailNotesSource?: "owner" | "suggested";
}

export interface ProjectCategory {
  id: string;
  label: string;
  accentColor: AccentColor;
  projects: Project[];
}

export interface Skill {
  id: string;
  icon: string;
  label: string;
  color: string;
  desc: string;
  category: "frontend" | "backend" | "tools";
}

export interface Experience {
  id: string;
  joinDate: string;
  endDate?: string;
  role: string;
  organization: string;
  description: string;
  current: boolean;
}

export interface Education {
  id: string;
  level: string;
  institution: string;
  board: string;
  year: string;
  gpa?: string;
  status?: string;
}

export interface BlogStory {
  id: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  tags: string[];
}
