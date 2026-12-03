"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { ProjectBlueprint } from "@/components/ui/ProjectBlueprint";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { EASE } from "@/constants/animation";
import { projectMedia } from "@/data/project-media";
import type { Project } from "@/types";

type ProjectMediaModalProps = {
  project: Project;
  onClose: () => void;
};

export function ProjectMediaModal({ project, onClose }: ProjectMediaModalProps) {
  const t = useTranslations("Projects.items");
  const tMedia = useTranslations("Media");
  const reduceMotion = useReducedMotion();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const media = projectMedia[project.id];

  useEffect(() => {
    lockScroll();
    return () => unlockScroll();
  }, [lockScroll, unlockScroll]);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      onClose();
    };

    window.addEventListener("keydown", handleKeyDown, true);
    return () => window.removeEventListener("keydown", handleKeyDown, true);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: EASE }}
      className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        aria-label={tMedia("close")}
        onClick={onClose}
        className="absolute inset-0 size-full cursor-default bg-black/80 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${tMedia("label")} — ${t(`${project.id}.title`)}`}
        initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
        transition={{ duration: reduceMotion ? 0 : 0.35, ease: EASE }}
        className="relative z-10 w-full max-w-5xl rounded-3xl border border-[var(--surface-border)] bg-[var(--card-bg)] p-4 shadow-2xl shadow-black/50 sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
              {tMedia("label")}
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-[var(--foreground)] sm:text-2xl">
              {t(`${project.id}.title`)}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={tMedia("close")}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] text-[var(--muted)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>

        {media ? (
          <ProjectMedia media={media} reduceMotion={reduceMotion} />
        ) : (
          <div className="rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 sm:p-6">
            <ProjectBlueprint projectId={project.id} large />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
