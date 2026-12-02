"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { EASE } from "@/constants/animation";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";

export function ERPCaseStudyModal({ onClose }: { onClose: () => void }) {
  const t = useTranslations("ERPCaseStudy");
  const reduceMotion = useReducedMotion();
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    lockScroll();
    return () => unlockScroll();
  }, [lockScroll, unlockScroll]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const metrics = [
    { key: "code", color: "text-[var(--accent)]" },
    { key: "drawer", color: "text-[#34D399]" },
    { key: "time", color: "text-[#38BDF8]" },
  ] as const;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-[120] flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label={t("close")}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="erp-modal-title"
        initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: reduceMotion ? 0 : 0.3, ease: EASE }}
        className="relative z-10 w-full max-w-[672px] rounded-3xl border border-[var(--surface-border)] bg-[#181B20] p-6 text-[#F1EFEA] shadow-2xl sm:p-8"
      >
        <button
          ref={closeRef}
          type="button"
          aria-label={t("close")}
          onClick={onClose}
          className="absolute right-4 top-4 inline-flex size-9 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <X className="size-4" />
        </button>

        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
          {t("eyebrow")}
        </p>
        <h2 id="erp-modal-title" className="mt-3 pr-10 text-2xl font-bold tracking-tight sm:text-3xl">
          {t("title")}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
          {t("description")}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {metrics.map((m) => (
            <div
              key={m.key}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            >
              <p className={`text-2xl font-bold tracking-tight ${m.color}`}>
                {t(`metrics.${m.key}.value`)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                {t(`metrics.${m.key}.label`)}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
