import type { AppLocale } from "@/i18n/routing";

export type ProjectId =
  | "travel-budget-planner"
  | "wine-service-admin"
  | "organization-chart"
  | "manufacturing-packing"
  | "b2b-marketplace"
  | "english-learning"
  | "art-metall-erp";

export type ProjectSize = "featured" | "wide" | "standard";

export type ProjectAccent =
  | "blue"
  | "violet"
  | "cyan"
  | "emerald"
  | "amber"
  | "rose"
  | "indigo";

export type ProjectMediaImageSlide = {
  type: "image";
  src: string;
};

export type ProjectMediaVideoSlide = {
  type: "video";
  poster: string;
  webm?: string;
  mp4?: string;
};

export type ProjectMediaSlide = ProjectMediaImageSlide | ProjectMediaVideoSlide;

export type ProjectMedia = {
  slides: ProjectMediaSlide[];
};

export type ProjectLinkKind = "live" | "github";

export type ProjectLink = {
  kind: ProjectLinkKind;
  href: string;
};

export type ProjectDetails = Record<AppLocale, string[]>;

export type CaseStudySection = {
  title: string;
  items: string[];
};

export type CaseStudyStat = {
  value: string;
  label: string;
};

export type ArchitecturePair = {
  theme: string;
  challenge: string;
  solution: string;
};

export type ProjectCaseStudy = {
  stats: CaseStudyStat[];
  longDescription?: string;
  challenge: CaseStudySection;
  solution: CaseStudySection;
  architecture?: ArchitecturePair[];
  features: CaseStudySection;
  results: CaseStudySection;
  stack: string[];
};

export type ProjectCaseStudyI18n = Record<AppLocale, ProjectCaseStudy>;

export type Project = {
  id: ProjectId;
  number: string;
  size: ProjectSize;
  accent: ProjectAccent;
  stack: string[];
  gallery: string[];
  details: ProjectDetails;
  caseStudy?: ProjectCaseStudyI18n;
};
