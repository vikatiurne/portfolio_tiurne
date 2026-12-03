import type { ProjectId, ProjectLink } from "@/types";

export const projectLinks: Partial<Record<ProjectId, ProjectLink[]>> = {
  "english-learning": [
    { kind: "live", href: "https://lingua-ai-virid.vercel.app/" },
  ],
  "travel-budget-planner": [
    { kind: "live", href: "https://my-budget-kappa.vercel.app" },
  ],
  "b2b-marketplace": [
    { kind: "live", href: "https://minimarketplace-six.vercel.app" },
  ],
};
