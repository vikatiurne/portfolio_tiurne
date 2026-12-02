"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, X } from "lucide-react";
import { EASE } from "@/constants/animation";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { ProjectActions } from "@/components/ui/ProjectActions";
import { ProjectBlueprint } from "@/components/ui/ProjectBlueprint";
import type { Project } from "@/types";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const t = useTranslations("Projects.items");
  const tModal = useTranslations("Modal");
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const highlights = t.raw(`${project.id}.highlights`) as string[];

  useEffect(() => {
    lockScroll();
    return () => unlockScroll();
  }, [lockScroll, unlockScroll]);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label={tModal("close")}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-title-${project.id}`}
        tabIndex={-1}
        data-lenis-prevent
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--surface-border)] bg-[var(--card-bg)] p-6 shadow-2xl shadow-black/40 md:p-8"
      >
        <div className="flex items-start justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--muted)]">
                {project.number}
              </span>
              <span className="rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
                {t(`${project.id}.category`)}
              </span>
            </div>

            <h2
              id={`project-title-${project.id}`}
              className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] md:text-4xl"
            >
              {t(`${project.id}.title`)}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={tModal("close")}
            className="shrink-0 rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] p-2 text-[var(--muted)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <div className="mt-6">
          <ProjectBlueprint projectId={project.id} large />
        </div>

        <div className="mt-6 space-y-6">
          <div className="flex flex-wrap items-center justify-end">
            <ProjectActions project={project} variant="modal" />
          </div>

          <section>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
              {tModal("description")}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--foreground)]">
              {t(`${project.id}.description`)}
            </p>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
                {tModal("role")}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]">
                {t(`${project.id}.role`)}
              </p>
            </section>

            <section>
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
                {tModal("stack")}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-[var(--surface-border)] bg-[var(--inner-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section>
            <h3 className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--muted)]">
              {tModal("highlights")}
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 text-sm leading-relaxed text-[var(--foreground)]"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-[var(--accent)]" aria-hidden />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </motion.div>
    </motion.div>
  );
}
