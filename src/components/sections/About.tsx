"use client";

import type { MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useTranslations } from "next-intl";
import { Braces } from "lucide-react";
import { EASE } from "@/constants/animation";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

export function About() {
  const t = useTranslations("About");
  const reduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const farX = useTransform(smoothX, [-0.5, 0.5], [-28, 28]);
  const farY = useTransform(smoothY, [-0.5, 0.5], [-28, 28]);
  const coreX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const coreY = useTransform(smoothY, [-0.5, 0.5], [18, -18]);

  const paragraphs = t.raw("paragraphs") as string[];
  const stats = [
    { value: "7", label: t("stats.projects") },
    { value: "35%", label: t("stats.refactor") },
    { value: "4", label: t("stats.roles") },
  ];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();

    mouseX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    mouseY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden scroll-mt-24 border-t border-white/5 bg-background px-6 py-32 md:px-10"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:80px_80px] opacity-50"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="relative mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2"
      >
        <motion.div variants={itemVariants} className="order-2 lg:order-1">
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-violet-400">
            {t("eyebrow")}
          </span>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-zinc-50 md:text-6xl">
            {t("title")}
          </h2>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-400 md:text-base">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
              >
                <p className="text-2xl font-semibold tracking-tight text-zinc-50">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] leading-snug text-zinc-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="order-1 lg:order-2">
          <div
            role="img"
            aria-label={t("avatar.label")}
            onMouseMove={handleMouseMove}
            onMouseLeave={resetMouse}
            className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center [perspective:1000px]"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 via-violet-500/10 to-transparent blur-3xl"
            />

            <motion.div
              style={{ rotateX, rotateY }}
              className="relative flex size-full items-center justify-center [transform-style:preserve-3d]"
            >
              <motion.div
                style={{ x: farX, y: farY }}
                className="absolute inset-6 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-zinc-800/70 to-zinc-950/80 shadow-2xl shadow-black/50 backdrop-blur-xl"
              />
              <motion.div
                style={{ x: farX, y: farY }}
                className="absolute inset-12 rounded-[2rem] border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-violet-500/5 to-transparent"
              />

              <motion.div
                style={{ x: coreX, y: coreY }}
                className="relative flex size-40 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-blue-500 via-violet-600 to-indigo-700 shadow-[0_0_70px_rgba(99,102,241,0.45)]"
              >
                <Braces className="size-16 text-white" aria-hidden />
              </motion.div>

              <motion.span
                style={{ x: farX, y: farY }}
                className="absolute bottom-8 left-8 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-zinc-300 backdrop-blur-md"
              >
                {t("avatar.role")}
              </motion.span>
              <motion.span
                style={{ x: coreX, y: coreY }}
                className="absolute right-8 top-8 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-[11px] font-medium text-blue-200 backdrop-blur-md"
              >
                {t("avatar.focus")}
              </motion.span>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
