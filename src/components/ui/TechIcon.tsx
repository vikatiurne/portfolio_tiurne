import type { ComponentType } from "react";
import { Camera, Cable, Mic, Sparkles } from "lucide-react";
import {
  SiDocker,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPrisma,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiRedux,
  SiStrapi,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiZod,
} from "react-icons/si";
import type { TechIconKey } from "@/data/tech-stack";
import { cn } from "@/lib/utils";

type TechIconComponent = ComponentType<{
  className?: string;
  "aria-hidden"?: boolean;
}>;

const iconComponents: Record<TechIconKey, TechIconComponent> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  node: SiNodedotjs,
  prisma: SiPrisma,
  postgres: SiPostgresql,
  redis: SiRedis,
  mongodb: SiMongodb,
  redux: SiRedux,
  docker: SiDocker,
  vercel: SiVercel,
  zod: SiZod,
  vitest: SiVitest,
  strapi: SiStrapi,
  serial: Cable,
  camera: Camera,
  speech: Mic,
  ai: Sparkles,
};

export const techIconHoverColors: Record<TechIconKey, string> = {
  react: "group-hover/tech:text-cyan-400",
  nextjs: "group-hover/tech:text-zinc-50",
  typescript: "group-hover/tech:text-blue-400",
  node: "group-hover/tech:text-green-400",
  prisma: "group-hover/tech:text-indigo-300",
  postgres: "group-hover/tech:text-sky-400",
  redis: "group-hover/tech:text-red-400",
  mongodb: "group-hover/tech:text-emerald-400",
  redux: "group-hover/tech:text-violet-400",
  docker: "group-hover/tech:text-blue-400",
  vercel: "group-hover/tech:text-zinc-50",
  zod: "group-hover/tech:text-blue-300",
  vitest: "group-hover/tech:text-yellow-300",
  strapi: "group-hover/tech:text-violet-400",
  serial: "group-hover/tech:text-amber-300",
  camera: "group-hover/tech:text-rose-300",
  speech: "group-hover/tech:text-sky-300",
  ai: "group-hover/tech:text-fuchsia-400",
};

type TechIconProps = {
  name: TechIconKey;
  className?: string;
};

export function TechIcon({ name, className }: TechIconProps) {
  const Icon = iconComponents[name];

  return <Icon className={cn("shrink-0", className)} aria-hidden />;
}
