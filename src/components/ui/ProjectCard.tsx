"use client";

import type { MouseEvent } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { EASE } from "@/constants/animation";
import type { Project, ProjectAccent, ProjectSize } from "@/types";
import { cn } from "@/lib/utils";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

const sizeClasses: Record<ProjectSize, string> = {
  featured: "min-h-[340px] md:col-span-2 md:row-span-2 lg:min-h-[420px]",
  wide: "min-h-[260px] md:col-span-2",
  standard: "min-h-[260px]",
};

const accentClasses: Record<ProjectAccent, string> = {
  blue: "from-blue-500/25 via-blue-400/10",
  violet: "from-violet-500/25 via-violet-400/10",
  cyan: "from-cyan-500/25 via-cyan-400/10",
  emerald: "from-emerald-500/25 via-emerald-400/10",
  amber: "from-amber-500/25 via-amber-400/10",
  rose: "from-rose-500/25 via-rose-400/10",
  indigo: "from-indigo-500/25 via-indigo-400/10",
};

type ProjectCardProps = {
  project: Project;
  onOpen?: (trigger: HTMLButtonElement) => void;
  isActive?: boolean;
};

export function ProjectCard({
  project,
  onOpen,
  isActive = false,
}: ProjectCardProps) {
  const t = useTranslations("Projects.items");
  const tModal = useTranslations("Modal");
  const reduceMotion = useReducedMotion();

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - bounds.left}px`,
    );
    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - bounds.top}px`,
    );
  };

  const resetSpotlight = (event: MouseEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--mouse-x", "50%");
    event.currentTarget.style.setProperty("--mouse-y", "50%");
  };

  return (
    <motion.article
      layoutId={project.id}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetSpotlight}
      whileHover={reduceMotion || isActive ? undefined : { y: -8, scale: 1.02 }}
      transition={{
        duration: 0.4,
        ease: EASE,
        layout: { duration: 0.6, ease: EASE },
      }}
      className={cn(
        "group relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-colors duration-500 hover:border-white/20 [--mouse-x:50%] [--mouse-y:50%] md:p-8",
        sizeClasses[project.size],
      )}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -right-24 -top-24 z-0 size-72 rounded-full bg-gradient-to-br to-transparent blur-3xl opacity-25 transition-opacity duration-500 group-hover:opacity-40",
          accentClasses[project.accent],
        )}
      />

      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 [background:radial-gradient(320px_circle_at_var(--mouse-x)_var(--mouse-y),rgba(59,130,246,0.2),transparent_65%)]"
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-10">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <span className="text-xs font-semibold tracking-[0.2em] text-zinc-500">
            {project.number}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-400 backdrop-blur-md">
            {t(`${project.id}.category`)}
          </span>
        </div>

        <div>
          <h3
            className={cn(
              "font-semibold tracking-tight text-zinc-50",
              project.size === "featured"
                ? "text-3xl md:text-4xl"
                : "text-2xl",
            )}
          >
            {t(`${project.id}.title`)}
          </h3>

          <p
            className={cn(
              "mt-3 max-w-2xl leading-relaxed text-zinc-400",
              project.size === "featured" ? "text-base" : "text-sm",
            )}
          >
            {t(`${project.id}.description`)}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300 transition-colors duration-300 hover:border-blue-500/40 hover:text-zinc-50"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {onOpen && (
        <button
          type="button"
          onClick={(event) => onOpen(event.currentTarget)}
          aria-label={`${t(`${project.id}.title`)} — ${tModal("open")}`}
          className="absolute inset-0 z-20 cursor-pointer rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        />
      )}
    </motion.article>
  );
}
