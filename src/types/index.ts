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

export type Project = {
  id: ProjectId;
  number: string;
  size: ProjectSize;
  accent: ProjectAccent;
  stack: string[];
};
