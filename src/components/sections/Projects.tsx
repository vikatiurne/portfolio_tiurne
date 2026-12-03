"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";
import { EASE } from "@/constants/animation";
import { projects } from "@/data/projects";
import { projectLinks } from "@/data/project-links";
import { ProjectBlueprint } from "@/components/ui/ProjectBlueprint";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useProjectModals } from "@/components/providers/ProjectModalProvider";
import type { Project } from "@/types";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Projects() {
  const t = useTranslations("Projects");
  const tErp = useTranslations("ERPCaseStudy");
  const { openProject, openMedia, openErp } = useProjectModals();

  const liveHref = (project: Project) =>
    projectLinks[project.id]?.find((link) => link.kind === "live")?.href;

  return (
    <section id="projects" className="scroll-mt-32 px-4 py-20 md:py-28">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto max-w-6xl"
      >
        <motion.div variants={item} className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
            {t("eyebrow")}
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] md:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--muted)]">
            {t("description")}
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project) => {
            const live = liveHref(project);
            const isErp = project.id === "art-metall-erp";
            return (
              <SpotlightCard key={project.id} className="h-full">
                <motion.article
                  variants={item}
                  className="group relative flex h-full flex-col rounded-3xl border border-[var(--surface-border)] bg-[linear-gradient(135deg,var(--card-gradient-from),var(--card-gradient-to))] p-5 transition-colors duration-200 hover:border-transparent hover:shadow-sm sm:p-6"
                >
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  aria-label={`${t(`items.${project.id}.title`)} — ${t("details")}`}
                  className="absolute inset-0 z-0 cursor-pointer rounded-3xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                />

                <div className="pointer-events-none relative z-10 flex h-full flex-col">
                  <ProjectBlueprint projectId={project.id} />

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-[12px] text-muted">
                      {t(`items.${project.id}.category`)}
                    </span>
                    <div className="pointer-events-auto flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openMedia(project)}
                        aria-label={`${t("media")} — ${t(`items.${project.id}.title`)}`}
                        className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md border border-(--surface-border) text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <ImageIcon className="size-3.5" aria-hidden />
                      </button>
                      {live && (
                        <a
                          href={live}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-[12px] font-medium transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          {t("liveDemo")}
                          <ArrowUpRight className="size-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--foreground)]">
                    {t(`items.${project.id}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {t(`items.${project.id}.description`)}
                  </p>

                  {isErp && (
                    <button
                      type="button"
                      onClick={openErp}
                      className="pointer-events-auto mt-4 inline-flex w-fit cursor-pointer items-center gap-1 rounded-lg border border-[var(--surface-border)] px-3 py-1.5 text-[12px] font-medium text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      {tErp("details")}
                      <ArrowUpRight className="size-3.5" />
                    </button>
                  )}

                  <div className="mt-auto pt-5">
                    <div className="border-t border-[var(--surface-border)] pt-4">
                      <ul className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-[var(--surface-border)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                </motion.article>
              </SpotlightCard>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
