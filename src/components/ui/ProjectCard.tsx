"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "@/constants/animation";
import { ProjectActions } from "@/components/ui/ProjectActions";
import { ProjectPreview } from "@/components/ui/ProjectPreview";
import type { Project } from "@/types";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

type ProjectCardProps = {
  project: Project;
  onOpen?: (trigger: HTMLButtonElement) => void;
  onMediaOpen?: (trigger: HTMLButtonElement) => void;
  isActive?: boolean;
};

export function ProjectCard({
  project,
  onOpen,
  onMediaOpen,
  isActive = false,
}: ProjectCardProps) {
  const t = useTranslations("Projects.items");
  const tModal = useTranslations("Modal");
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layoutId={project.id}
      variants={cardVariants}
      whileHover={reduceMotion || isActive ? undefined : { y: -6 }}
      transition={{
        duration: 0.4,
        ease: EASE,
        layout: { duration: 0.6, ease: EASE },
      }}
      className="group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-colors duration-500 hover:border-white/25"
    >
      <div className="relative">
        <ProjectPreview project={project} />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-end p-4">
          <div className="pointer-events-auto">
            <ProjectActions project={project} onMediaOpen={onMediaOpen} />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 md:p-7">
        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-500">
          {t(`${project.id}.category`)}
        </span>

        <h3 className="mt-4 min-h-16 line-clamp-2 text-2xl font-semibold tracking-tight text-zinc-50">
          {t(`${project.id}.title`)}
        </h3>

        <p className="mt-3 min-h-12 line-clamp-2 text-sm leading-relaxed text-zinc-400">
          {t(`${project.id}.description`)}
        </p>

        <ul className="mt-5 flex h-14 flex-wrap content-start gap-2 overflow-hidden">
          {project.stack.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300"
            >
              {technology}
            </li>
          ))}
        </ul>

        {onOpen && (
          <div className="mt-auto pt-6">
            <button
              type="button"
              onClick={(event) => onOpen(event.currentTarget)}
              aria-label={`${t(`${project.id}.title`)} — ${tModal("details")}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              {tModal("details")}
              <ArrowUpRight className="size-4" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </motion.article>
  );
}
