"use client";

import { useEffect, useRef } from "react";
import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Check, X } from "lucide-react";
import { EASE } from "@/constants/animation";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import type { Project } from "@/types";

const contentVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE, delay: 0.15 },
  },
  exit: { opacity: 0, transition: { duration: 0.15, ease: EASE } },
};

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const t = useTranslations("Projects.items");
  const tModal = useTranslations("Modal");
  const { stopScroll, startScroll } = useSmoothScroll();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const highlights = t.raw(`${project.id}.highlights`) as string[];

  useEffect(() => {
    stopScroll();

    return () => startScroll();
  }, [stopScroll, startScroll]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      <motion.button
        type="button"
        tabIndex={-1}
        aria-label={tModal("close")}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`project-title-${project.id}`}
        tabIndex={-1}
        data-lenis-prevent
        layoutId={project.id}
        transition={{ layout: { duration: 0.6, ease: EASE } }}
        className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/10 bg-zinc-950/95 p-6 shadow-2xl shadow-black/50 backdrop-blur-xl md:p-10"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-500/15 via-violet-500/5 to-transparent"
        />

        <div className="relative flex items-start justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold tracking-[0.2em] text-zinc-500">
                {project.number}
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-400 backdrop-blur-md">
                {t(`${project.id}.category`)}
              </span>
            </div>

            <h2
              id={`project-title-${project.id}`}
              className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 md:text-5xl"
            >
              {t(`${project.id}.title`)}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={tModal("close")}
            className="shrink-0 rounded-full border border-white/10 bg-white/5 p-2 text-zinc-400 backdrop-blur-md transition-colors duration-300 hover:border-white/20 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="size-5" aria-hidden />
          </button>
        </div>

        <motion.div
          variants={contentVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="relative mt-8 space-y-8"
        >
          <section>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
              {tModal("description")}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-zinc-300 md:text-lg">
              {t(`${project.id}.description`)}
            </p>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                {tModal("role")}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 md:text-base">
                {t(`${project.id}.role`)}
              </p>
            </section>

            <section>
              <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
                {tModal("stack")}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300 transition-colors duration-300 hover:border-blue-500/40 hover:text-zinc-50"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-zinc-500">
              {tModal("highlights")}
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-zinc-300"
                >
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-blue-400"
                    aria-hidden
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
