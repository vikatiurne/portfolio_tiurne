"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowDown, Layers } from "lucide-react";
import { EASE } from "@/constants/animation";
import { useProjectModals } from "@/components/providers/ProjectModalProvider";
import { Link as LocalizedLink } from "@/i18n/navigation";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const metrics = ["experience", "refactor", "specialization"] as const;

export function Hero() {
  const t = useTranslations("Hero");
  const reduceMotion = useReducedMotion();
  const { openErp } = useProjectModals();

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-20 pt-16 sm:pt-20 md:pb-28">
      <motion.div
        variants={container}
        initial="hidden"
        animate={reduceMotion ? "visible" : undefined}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto max-w-6xl"
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface)] px-4 py-2 font-mono text-[11px] text-[var(--muted)]"
        >
          <span className="size-2 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.15)]" />
          {t("eyebrow")}
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-7 max-w-5xl text-[clamp(2.25rem,6vw,54px)] font-bold leading-[1.08] tracking-tight text-[var(--foreground)]"
        >
          {t("title")}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--muted)]"
        >
          {t("description")}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
          <LocalizedLink
            href="#projects"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-gradient-to-r from-[var(--gradient-from)] to-[var(--gradient-to)] px-5 text-sm font-medium text-[var(--accent-foreground)] transition duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {t("ctaProjects")}
            <ArrowDown className="size-4" />
          </LocalizedLink>
          <button
            type="button"
            onClick={openErp}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-lg border border-[var(--surface-border)] bg-transparent px-5 text-sm font-medium text-[var(--foreground)] transition-colors duration-200 hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {t("ctaCase")}
            <Layers className="size-4" />
          </button>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {metrics.map((key) => (
            <div
              key={key}
              className="rounded-2xl border border-[var(--surface-border)] bg-[var(--card-base)] p-5"
            >
              <p className="text-xs text-[var(--muted)]">{t(`metrics.${key}.label`)}</p>
              <p className="mt-2 bg-gradient-to-r from-[var(--number-gradient-from)] to-[var(--number-gradient-to)] bg-clip-text text-2xl font-bold tracking-tight text-transparent">
                {t(`metrics.${key}.value`)}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {t(`metrics.${key}.description`)}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
