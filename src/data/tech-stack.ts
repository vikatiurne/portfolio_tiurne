export type TechIconKey =
  | "react"
  | "nextjs"
  | "typescript"
  | "node"
  | "prisma"
  | "postgres"
  | "redis"
  | "mongodb"
  | "redux"
  | "docker"
  | "vercel"
  | "zod"
  | "vitest"
  | "strapi"
  | "serial"
  | "camera"
  | "speech"
  | "ai";

export const techStack: { name: string; icon: TechIconKey }[] = [
  { name: "React", icon: "react" },
  { name: "Next.js", icon: "nextjs" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Node.js", icon: "node" },
  { name: "Prisma", icon: "prisma" },
  { name: "PostgreSQL", icon: "postgres" },
  { name: "Redis", icon: "redis" },
  { name: "MongoDB", icon: "mongodb" },
  { name: "Redux Toolkit", icon: "redux" },
  { name: "Zod", icon: "zod" },
  { name: "Vitest", icon: "vitest" },
  { name: "Strapi", icon: "strapi" },
  { name: "Docker", icon: "docker" },
  { name: "Vercel", icon: "vercel" },
  { name: "Web Serial API", icon: "serial" },
  { name: "Media Devices API", icon: "camera" },
  { name: "Speech Recognition API", icon: "speech" },
  { name: "AI / LLM", icon: "ai" },
];
