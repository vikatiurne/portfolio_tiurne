"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Check,
  Lightbulb,
  TrendingUp,
} from "lucide-react";
import { EASE } from "@/constants/animation";
import { projects } from "@/data/projects";
import { projectLinks } from "@/data/project-links";
import { isAppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ProjectCarousel } from "@/components/ui/ProjectCarousel";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import type { Project, ProjectAccent } from "@/types";
import { cn } from "@/lib/utils";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const accentClasses: Record<ProjectAccent, string> = {
  blue: "from-blue-500/25 via-blue-500/5",
  violet: "from-violet-500/25 via-violet-500/5",
  cyan: "from-cyan-500/25 via-cyan-500/5",
  emerald: "from-emerald-500/25 via-emerald-500/5",
  amber: "from-amber-500/25 via-amber-500/5",
  rose: "from-rose-500/25 via-rose-500/5",
  indigo: "from-indigo-500/25 via-indigo-500/5",
};

const accentBadge: Record<ProjectAccent, string> = {
  blue: "border-blue-500/25 bg-blue-500/10 text-blue-400",
  violet: "border-violet-500/25 bg-violet-500/10 text-violet-400",
  cyan: "border-cyan-500/25 bg-cyan-500/10 text-cyan-400",
  emerald: "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
  amber: "border-amber-500/25 bg-amber-500/10 text-amber-400",
  rose: "border-rose-500/25 bg-rose-500/10 text-rose-400",
  indigo: "border-indigo-500/25 bg-indigo-500/10 text-indigo-400",
};

function SectionHeading({
  index,
  title,
}: {
  index: string;
  title: string;
}) {
  return (
    <>
      <div className="flex items-center gap-3">
        <span className="h-px w-10 bg-gradient-to-r from-[var(--accent)] to-transparent" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--accent-text)]">
          {index}
        </span>
      </div>
      <h2 className="mt-4 text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-4xl">
        {title}
      </h2>
    </>
  );
}

function ListCard({
  icon,
  children,
}: {
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <li className="flex gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 text-sm leading-relaxed text-[var(--foreground)]">
      <span className="mt-0.5 shrink-0 text-[var(--accent-text)]">{icon}</span>
      <span>{children}</span>
    </li>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const t = useTranslations("ProjectDetail");
  const tProjects = useTranslations("Projects.items");
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const activeLocale = isAppLocale(locale) ? locale : "uk";
  const caseStudy = project.caseStudy?.[activeLocale] ?? null;
  const details = project.details[activeLocale];
  const links = projectLinks[project.id] ?? [];
  const stack = caseStudy?.stack ?? project.stack;
  const projectIndex = projects.findIndex((entry) => entry.id === project.id);
  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <>
      <header className="relative overflow-hidden border-b border-[var(--surface-border)] px-4 pb-14 pt-6 md:pb-20">
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute -right-28 -top-40 size-[30rem] rounded-full bg-gradient-to-br to-transparent blur-[120px] opacity-70",
            accentClasses[project.accent],
          )}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--grid-dot)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-dot)_1px,transparent_1px)] bg-[length:64px_64px] opacity-40"
        />

        <div className="relative mx-auto max-w-6xl">
          <div className="flex items-center justify-between gap-4">
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--muted)] transition-colors duration-200 hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <ArrowLeft className="size-4" aria-hidden />
              {t("backToProjects")}
            </Link>

            <div className="flex items-center gap-2">
              <LanguageSwitcher />
              <ThemeSwitcher className="rounded-lg border border-[var(--surface-border)] p-0.5" />
            </div>
          </div>

          <motion.div
            variants={container}
            initial={reduceMotion ? undefined : "hidden"}
            animate="visible"
            className="mt-14 max-w-4xl md:mt-20"
          >
            <motion.div variants={item}>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                {t(caseStudy ? "caseStudy" : "projectDetails")}
              </span>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[var(--muted)]">
                  {project.number}
                </span>
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 text-[11px] font-medium",
                    accentBadge[project.accent],
                  )}
                >
                  {tProjects(`${project.id}.category`)}
                </span>
                <span className="rounded-full border border-[var(--surface-border)] bg-[var(--inner-bg)] px-3 py-1 text-[11px] font-medium text-[var(--muted)]">
                  {tProjects(`${project.id}.role`)}
                </span>
              </div>

              <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight text-[var(--foreground)] md:text-6xl">
                {tProjects(`${project.id}.title`)}
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-relaxed text-[var(--muted)] md:text-lg">
                {tProjects(`${project.id}.description`)}
              </p>
            </motion.div>

            <motion.ul
              variants={item}
              className="mt-7 flex flex-wrap gap-2"
              aria-label={t("stack")}
            >
              {project.stack.map((technology) => (
                <li
                  key={technology}
                  className="rounded-md border border-[var(--surface-border)] bg-[var(--inner-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                >
                  {technology}
                </li>
              ))}
            </motion.ul>

            {links.length > 0 && (
              <motion.div variants={item} className="mt-7 flex flex-wrap gap-2">
                {links.map((link) => (
                  <a
                    key={`${link.kind}-${link.href}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--surface-border)] bg-[var(--inner-bg)] px-4 text-sm font-medium text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {link.kind === "live" ? t("liveDemo") : t("github")}
                    <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ))}
              </motion.div>
            )}
          </motion.div>
        </div>
      </header>

      <div className="px-4 py-10 md:py-14">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
          className="mx-auto max-w-6xl"
        >
          <ProjectCarousel
            images={project.gallery}
            title={tProjects(`${project.id}.title`)}
            accent={project.accent}
          />
        </motion.div>
      </div>

      <section className="border-t border-[var(--surface-border)] px-4 py-16 md:py-24">
        <motion.div
          variants={container}
          initial={reduceMotion ? undefined : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mx-auto max-w-6xl space-y-16 md:space-y-24"
        >
          {caseStudy ? (
            <>
              {caseStudy.longDescription && (
                <motion.p
                  variants={item}
                  className="max-w-4xl border-l-2 border-[var(--accent)] pl-4 text-base leading-relaxed text-[var(--muted)] md:pl-6 md:text-lg"
                >
                  {caseStudy.longDescription}
                </motion.p>
              )}

              <motion.div
                variants={item}
                className="grid gap-3 sm:grid-cols-3"
              >
                {caseStudy.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[var(--surface-border)] bg-[linear-gradient(135deg,var(--card-gradient-from),var(--card-gradient-to))] p-5"
                  >
                    <p className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
                      {stat.value}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>

              <div className="grid gap-6 lg:grid-cols-2">
                <motion.div
                  variants={item}
                  className="rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-5 sm:p-6"
                >
                  <SectionHeading
                    index="01"
                    title={caseStudy.challenge.title}
                  />
                  <ul className="mt-6 space-y-3">
                    {caseStudy.challenge.items.map((entry) => (
                      <ListCard
                        key={entry}
                        icon={<AlertTriangle className="size-4" aria-hidden />}
                      >
                        {entry}
                      </ListCard>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  variants={item}
                  className="rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-5 sm:p-6"
                >
                  <SectionHeading
                    index="02"
                    title={caseStudy.solution.title}
                  />
                  <ul className="mt-6 space-y-3">
                    {caseStudy.solution.items.map((entry) => (
                      <ListCard
                        key={entry}
                        icon={<Lightbulb className="size-4" aria-hidden />}
                      >
                        {entry}
                      </ListCard>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <motion.div variants={item}>
                <SectionHeading index="03" title={caseStudy.features.title} />
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {caseStudy.features.items.map((feature) => {
                    const separatorIndex = feature.indexOf(":");
                    const name =
                      separatorIndex > 0
                        ? feature.slice(0, separatorIndex)
                        : feature;
                    const description =
                      separatorIndex > 0
                        ? feature.slice(separatorIndex + 1).trim()
                        : "";

                    return (
                      <article
                        key={feature}
                        className="rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4"
                      >
                        <span className="inline-flex size-8 items-center justify-center rounded-lg border border-[var(--surface-border)] bg-[var(--card-base)] text-[var(--accent-text)]">
                          <Boxes className="size-4" aria-hidden />
                        </span>
                        <h3 className="mt-4 text-sm font-semibold text-[var(--foreground)]">
                          {name}
                        </h3>
                        {description && (
                          <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                            {description}
                          </p>
                        )}
                      </article>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div variants={item}>
                <SectionHeading index="04" title={caseStudy.results.title} />
                <ul className="mt-6 grid gap-3 md:grid-cols-3">
                  {caseStudy.results.items.map((entry) => (
                    <ListCard
                      key={entry}
                      icon={<TrendingUp className="size-4" aria-hidden />}
                    >
                      {entry}
                    </ListCard>
                  ))}
                </ul>
              </motion.div>
            </>
          ) : (
            <motion.div variants={item}>
              <SectionHeading
                index="01"
                title={t("projectDetails")}
              />
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {details.map((detail) => (
                  <ListCard
                    key={detail}
                    icon={<Check className="size-4" aria-hidden />}
                  >
                    {detail}
                  </ListCard>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.div>
      </section>

      <section className="border-t border-[var(--surface-border)] px-4 py-16 md:py-20">
        <motion.div
          variants={container}
          initial={reduceMotion ? undefined : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto max-w-6xl"
        >
          <motion.div variants={item}>
            <SectionHeading
              index={caseStudy ? "05" : "02"}
              title={t("stack")}
            />
          </motion.div>

          <motion.ul variants={item} className="mt-6 flex flex-wrap gap-2.5">
            {stack.map((technology) => (
              <li
                key={technology}
                className="rounded-lg border border-[var(--surface-border)] bg-[var(--inner-bg)] px-4 py-2 text-sm font-medium text-[var(--foreground)]"
              >
                {technology}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </section>

      <section className="border-t border-[var(--surface-border)] px-4 py-16 md:py-20">
        <motion.div
          variants={container}
          initial={reduceMotion ? undefined : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mx-auto grid max-w-6xl gap-3 md:grid-cols-2"
        >
          <motion.div variants={item}>
            <Link
              href={`/projects/${previousProject.id}`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-5 transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:p-6"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                {t("previousProject")}
              </span>
              <span className="mt-6 flex items-center gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--muted)] transition-transform duration-200 group-hover:-translate-x-1">
                  <ArrowLeft className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block font-mono text-[11px] text-[var(--muted)]">
                    {previousProject.number}
                  </span>
                  <span className="mt-1 block text-lg font-bold text-[var(--foreground)] md:text-xl">
                    {tProjects(`${previousProject.id}.title`)}
                  </span>
                </span>
              </span>
            </Link>
          </motion.div>

          <motion.div variants={item}>
            <Link
              href={`/projects/${nextProject.id}`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-5 text-right transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] sm:p-6"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                {t("nextProject")}
              </span>
              <span className="mt-6 flex items-center justify-end gap-3">
                <span>
                  <span className="block font-mono text-[11px] text-[var(--muted)]">
                    {nextProject.number}
                  </span>
                  <span className="mt-1 block text-lg font-bold text-[var(--foreground)] md:text-xl">
                    {tProjects(`${nextProject.id}.title`)}
                  </span>
                </span>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
