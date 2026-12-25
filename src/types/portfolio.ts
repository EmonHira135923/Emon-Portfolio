import type { ReactNode } from "react";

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
  icon: ReactNode;
  label: string;
  color: string;
  desc?: string;
}

export interface NavLinkProps {
  href: string;
  children: ReactNode;
  onClick?: () => void;
}
