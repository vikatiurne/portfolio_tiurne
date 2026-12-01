"use client";

import { useEffect, useRef, type ComponentType } from "react";
import { motion, useAnimationFrame, useMotionValue, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { Camera, Cable, Sparkles } from "lucide-react";
import {
  SiDocker,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPrisma,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiRedux,
  SiStrapi,
  SiTypescript,
  SiVercel,
  SiVitest,
  SiZod,
} from "react-icons/si";
import { EASE } from "@/constants/animation";
import { techStack, type TechIconKey } from "@/data/tech-stack";

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: EASE },
  },
};

type TechIcon = ComponentType<{ className?: string }>;

const icons: Record<TechIconKey, TechIcon> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  node: SiNodedotjs,
  prisma: SiPrisma,
  postgres: SiPostgresql,
  redis: SiRedis,
  mongodb: SiMongodb,
  redux: SiRedux,
  docker: SiDocker,
  vercel: SiVercel,
  zod: SiZod,
  vitest: SiVitest,
  strapi: SiStrapi,
  serial: Cable,
  camera: Camera,
  ai: Sparkles,
};

function TechRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden}>
      {techStack.map((item) => {
        const Icon = icons[item.icon];

        return (
          <div
            key={item.name}
            className="flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-md"
          >
            <Icon className="size-5 text-zinc-300" />
            <span className="text-sm font-medium text-zinc-300">
              {item.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function TechStack() {
  const t = useTranslations("TechStack");
  const trackRef = useRef<HTMLDivElement>(null);
  const rowWidth = useRef(0);
  const x = useMotionValue(0);

  useEffect(() => {
    const firstRow = trackRef.current?.firstElementChild;

    if (!firstRow) return;

    const measure = () => {
      rowWidth.current = firstRow.getBoundingClientRect().width;
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(firstRow);

    return () => observer.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    const width = rowWidth.current;

    if (!width) return;

    const next = x.get() - delta * 0.06;

    x.set(next <= -width ? next + width : next);
  });

  return (
    <section
      id="tech-stack"
      className="relative overflow-hidden border-t border-white/5 bg-surface/10 py-20"
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="mx-auto max-w-6xl px-6 md:px-10"
      >
        <motion.div variants={itemVariants} className="max-w-2xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-blue-400">
            {t("eyebrow")}
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 md:text-5xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-base">
            {t("description")}
          </p>
        </motion.div>
      </motion.div>

      <div
        aria-label={t("marqueeLabel")}
        className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <motion.div ref={trackRef} className="marquee-track flex" style={{ x }}>
          <TechRow />
          <TechRow hidden />
        </motion.div>

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-surface/10 to-transparent md:w-32"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-surface/10 to-transparent md:w-32"
        />
      </div>
    </section>
  );
}
