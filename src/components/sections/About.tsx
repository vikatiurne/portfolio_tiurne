"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { EASE } from "@/constants/animation";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const cardClass =
  "rounded-3xl border border-[var(--surface-border)] bg-[linear-gradient(160deg,var(--card-gradient-from),var(--card-gradient-to))] transition-colors duration-200 hover:border-transparent";

export function About() {
  const t = useTranslations("About");
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <section id="about" className="scroll-mt-32 px-4 py-20 md:py-28">
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-3"
      >
        <SpotlightCard className="lg:col-span-2">
          <motion.div
            variants={item}
            className={`${cardClass} h-full p-6 sm:p-8`}
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
              {t("eyebrow")}
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] md:text-4xl">
              {t("title")}
            </h2>
            <div className="mt-6 space-y-4">
              {paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-[var(--muted)] md:text-base">
                  {p}
                </p>
              ))}
            </div>
          </motion.div>
        </SpotlightCard>

        <div className="flex flex-col gap-5 lg:col-span-1">
          <SpotlightCard className="flex-1">
            <motion.div
              variants={item}
              className={`${cardClass} flex h-full flex-col justify-between p-6`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                {t("cards.languages.title")}
              </p>
              <div className="mt-4">
                <p className="text-base font-semibold text-[var(--foreground)]">
                  {t("cards.languages.value")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {t("cards.languages.description")}
                </p>
              </div>
            </motion.div>
          </SpotlightCard>

          <SpotlightCard className="flex-1">
            <motion.div
              variants={item}
              className={`${cardClass} flex h-full flex-col justify-between p-6`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]">
                {t("cards.process.title")}
              </p>
              <div className="mt-4">
                <p className="text-base font-semibold text-[var(--foreground)]">
                  {t("cards.process.value")}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  {t("cards.process.description")}
                </p>
              </div>
            </motion.div>
          </SpotlightCard>
        </div>
      </motion.div>
    </section>
  );
}
