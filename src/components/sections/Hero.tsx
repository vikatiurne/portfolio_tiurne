"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EASE } from "@/constants/animation";
import { Link as LocalizedLink } from "@/i18n/navigation";
import { MagneticButton } from "@/components/ui/MagneticButton";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

const orbs = [
  {
    className: "absolute -top-48 left-[8%] size-[30rem] rounded-full bg-blue-500/20 blur-[120px]",
    animate: { x: [0, 48, 0], y: [0, 32, 0], opacity: [0.4, 0.7, 0.4] },
    duration: 16,
  },
  {
    className: "absolute -right-40 top-1/4 size-[32rem] rounded-full bg-violet-500/20 blur-[130px]",
    animate: { x: [0, -56, 0], y: [0, 48, 0], opacity: [0.35, 0.65, 0.35] },
    duration: 20,
  },
  {
    className: "absolute -bottom-52 left-1/3 size-[26rem] rounded-full bg-blue-400/10 blur-[140px]",
    animate: { x: [0, 40, 0], y: [0, -40, 0], opacity: [0.3, 0.55, 0.3] },
    duration: 18,
  },
];

export function Hero() {
  const t = useTranslations("Hero");
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-svh items-center overflow-hidden bg-background pt-28 pb-24"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

        {orbs.map((orb) => (
          <motion.div
            key={orb.className}
            className={orb.className}
            animate={reduceMotion ? undefined : orb.animate}
            transition={{
              duration: orb.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="relative mx-auto w-full max-w-6xl px-6 md:px-10"
      >
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-400 backdrop-blur-md"
        >
          <span className="size-1.5 rounded-full bg-blue-400 shadow-[0_0_14px_rgba(96,165,250,0.9)]" />
          {t("role")}
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-8 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tight text-zinc-50 md:text-7xl lg:text-8xl"
        >
          {t("titleStart")}{" "}
          <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
            {t("titleAccent")}
          </span>{" "}
          {t("titleEnd")}
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-8 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg"
        >
          {t("description")}
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center"
        >
          <MagneticButton href="#projects">
            {t("cta")}
            <ArrowUpRight className="size-4" />
          </MagneticButton>

          <LocalizedLink
            href="#about"
            className="inline-flex h-12 items-center gap-2 rounded-full px-2 text-sm font-medium text-zinc-300 transition-colors duration-300 hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            {t("about")}
            <ArrowDown className="size-4" />
          </LocalizedLink>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-zinc-500 md:flex">
        <span>{t("scroll")}</span>
        <ArrowDown className="size-4 animate-bounce text-blue-400" />
      </div>
    </section>
  );
}
