"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { EASE } from "@/constants/animation";
import { TechIcon } from "@/components/ui/TechIcon";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { type TechIconKey } from "@/data/tech-stack";
import { cn } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const groups = [
  {
    id: "frontend",
    className: "md:col-span-2 md:row-span-2",
    tilesClass: "grid-cols-2",
    size: "xl" as const,
    icons: ["react", "nextjs", "typescript", "redux", "zod", "vitest"] as TechIconKey[],
  },
  {
    id: "backend",
    className: "md:col-span-2",
    tilesClass: "grid-cols-2 sm:grid-cols-3",
    size: "md" as const,
    icons: ["node", "prisma", "postgres", "redis", "mongodb", "strapi"] as TechIconKey[],
  },
  {
    id: "hardware",
    className: "md:col-span-1",
    tilesClass: "grid-cols-1",
    size: "sm" as const,
    icons: ["serial", "camera", "speech"] as TechIconKey[],
  },
  {
    id: "infra",
    className: "md:col-span-1",
    tilesClass: "grid-cols-1",
    size: "sm" as const,
    icons: ["ai", "docker", "vercel"] as TechIconKey[],
  },
];

const iconLabels: Record<TechIconKey, string> = {
  react: "React",
  nextjs: "Next.js",
  typescript: "TypeScript",
  node: "Node.js",
  prisma: "Prisma",
  postgres: "PostgreSQL",
  redis: "Redis",
  mongodb: "MongoDB",
  redux: "Redux Toolkit",
  docker: "Docker",
  vercel: "Vercel",
  zod: "Zod",
  vitest: "Vitest",
  strapi: "Strapi",
  serial: "Web Serial",
  camera: "Media Devices",
  speech: "Speech Recognition API",
  ai: "AI/LLM",
};

export function TechStack() {
  const t = useTranslations("TechStack");

  return (
    <section id="tech-stack" className="scroll-mt-32 px-4 py-20 md:py-28">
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

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-4">
          {groups.map((group) => (
            <SpotlightCard key={group.id} className={cn("h-full", group.className)}>
              <motion.article
                variants={item}
                className={cn(
                  "flex h-full flex-col rounded-3xl border border-[var(--surface-border)] p-5 transition-colors duration-200 hover:border-transparent sm:p-6",
                  group.id === "hardware"
                    ? "bg-[linear-gradient(135deg,var(--card-gradient-from-strong),var(--card-gradient-to))]"
                    : "bg-[linear-gradient(135deg,var(--card-gradient-from),var(--card-gradient-to))]",
                )}
              >
              <h3 className="text-base font-semibold text-[var(--foreground)]">
                {t(`groups.${group.id}.title`)}
              </h3>
              <div className={cn("mt-4 grid gap-3", group.tilesClass)}>
                {group.icons.map((icon) => {
                  const xl = group.size === "xl";
                  return (
                    <div
                      key={icon}
                      className={cn(
                        "rounded-xl border border-[var(--surface-border)] bg-[var(--inner-bg)]",
                        xl
                          ? "flex flex-col items-start gap-3 p-5"
                          : "flex items-center gap-3 px-3 py-3",
                      )}
                    >
                      <TechIcon
                        name={icon}
                        className={cn(
                          "shrink-0 text-[var(--muted)]",
                          xl ? "size-8" : "size-5",
                        )}
                      />
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "font-mono text-[var(--foreground)]",
                            xl ? "text-base" : "truncate text-sm",
                          )}
                        >
                          {iconLabels[icon]}
                        </p>
                        {xl && (
                          <p className="mt-0.5 text-xs leading-snug text-[var(--muted)]">
                            {t(`descriptions.${icon}`)}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              </motion.article>
            </SpotlightCard>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
