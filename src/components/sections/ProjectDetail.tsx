"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Images,
  Sparkles,
} from "lucide-react";
import { EASE } from "@/constants/animation";
import { projects } from "@/data/projects";
import { projectLinks } from "@/data/project-links";
import { projectMedia } from "@/data/project-media";
import { isAppLocale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { ProjectGallery } from "@/components/ui/ProjectGallery";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";
import type { Project } from "@/types";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

function splitFeature(feature: string) {
  const separatorIndex = feature.indexOf(":");
  if (separatorIndex <= 0) return { name: feature, description: "" };
  return {
    name: feature.slice(0, separatorIndex).trim(),
    description: feature.slice(separatorIndex + 1).trim(),
  };
}

function ResultItem({ text }: { text: string }) {
  const separatorIndex = text.indexOf(":");
  if (separatorIndex > 0 && separatorIndex < 80) {
    return (
      <li className="flex gap-3 text-sm leading-relaxed text-[var(--foreground)]">
        <CheckCircle2
          className="mt-0.5 size-4 shrink-0 text-[var(--accent-text)]"
          aria-hidden
        />
        <span>
          <strong className="font-semibold text-[var(--foreground)]">
            {text.slice(0, separatorIndex + 1)}
          </strong>{" "}
          <span className="text-[var(--muted)]">
            {text.slice(separatorIndex + 1).trim()}
          </span>
        </span>
      </li>
    );
  }

  return (
    <li className="flex gap-3 text-sm leading-relaxed text-[var(--muted)]">
      <CheckCircle2
        className="mt-0.5 size-4 shrink-0 text-[var(--accent-text)]"
        aria-hidden
      />
      <span>{text}</span>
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
  const mediaImages = (projectMedia[project.id]?.slides ?? []).flatMap((slide) =>
    slide.type === "image" ? [slide.src] : [],
  );
  const galleryImages = Array.from(
    new Set([...project.gallery, ...mediaImages]),
  );
  const stack = caseStudy?.stack ?? project.stack;
  const projectIndex = projects.findIndex((entry) => entry.id === project.id);
  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const architecturePairs = caseStudy
    ? (caseStudy.architecture ??
      Array.from(
        {
          length: Math.max(
            caseStudy.challenge.items.length,
            caseStudy.solution.items.length,
          ),
        },
        (_, i) => ({
          theme:
            caseStudy.challenge.items[i]?.split(":")[0]?.trim() ?? "",
          challenge: caseStudy.challenge.items[i] ?? "",
          solution: caseStudy.solution.items[i] ?? "",
        }),
      )
        .filter((pair) => pair.challenge || pair.solution)
        .slice(0, 4))
    : [];

  return (
    <>
      <header className="relative border-b border-[var(--surface-border)] px-4 pb-10 pt-6 md:pb-14">
        <div className="mx-auto max-w-6xl">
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
            className="mt-10 md:mt-14"
          >
            <motion.div variants={item}>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)]">
                {t(caseStudy ? "caseStudy" : "projectDetails")}
              </span>
              <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl lg:text-5xl">
                {tProjects(`${project.id}.title`)}
              </h1>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                {caseStudy?.longDescription ?? tProjects(`${project.id}.description`)}
              </p>
            </motion.div>

            {caseStudy && (
              <motion.div
                variants={item}
                className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4"
              >
                {caseStudy.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 sm:p-5"
                  >
                    <p className="text-3xl font-bold tracking-tight text-[var(--accent-text)]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            <motion.div variants={item} className="mt-6">
              <ul className="flex max-w-4xl flex-wrap gap-2" aria-label={t("stack")}>
                {stack.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-[var(--surface-border)] bg-[var(--inner-bg)] px-2.5 py-1 font-mono text-[11px] text-[var(--muted)]"
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {links.map((link) => (
                  <a
                    key={`${link.kind}-${link.href}`}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--surface-border)] bg-[var(--inner-bg)] px-3.5 text-xs font-medium text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {link.kind === "live" ? t("liveDemo") : t("github")}
                    <ArrowUpRight className="size-3.5" aria-hidden />
                  </a>
                ))}
                <a
                  href="#gallery"
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-[var(--surface-border)] bg-[var(--inner-bg)] px-3.5 text-xs font-medium text-[var(--foreground)] transition-colors duration-200 hover:border-[var(--accent)] hover:text-[var(--accent-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {t("allScreenshots")}
                  <Images className="size-3.5" aria-hidden />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </header>

      <div className="px-4 py-8 md:py-10">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.1 }}
          className="mx-auto max-w-6xl"
        >
          <ProjectGallery
            images={galleryImages}
            title={tProjects(`${project.id}.title`)}
            accent={project.accent}
          />
        </motion.div>
      </div>

      <section className="border-t border-[var(--surface-border)] px-4 py-10 md:py-14">
        <motion.div
          variants={container}
          initial={reduceMotion ? undefined : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="mx-auto max-w-6xl space-y-8 md:space-y-10"
        >
          {caseStudy ? (
            <>
              <motion.div variants={item}>
                <div className="max-w-3xl">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
                    {t("caseStudy")}
                  </span>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
                    {t("architectureTitle")}
                  </h2>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {architecturePairs.map((pair, index) => (
                    <article
                      key={`${pair.theme}-${index}`}
                      className="rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 sm:p-5"
                    >
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 text-sm font-semibold leading-snug text-[var(--foreground)]">
                        {pair.theme}
                      </h3>
                      {pair.challenge && (
                        <div className="mt-3">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-400">
                            {t("challengeLabel")}
                          </p>
                          <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-[var(--muted)] sm:text-sm">
                            {pair.challenge}
                          </p>
                        </div>
                      )}
                      {pair.solution && (
                        <div className="mt-4">
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                            {t("solutionLabel")}
                          </p>
                          <p className="mt-1.5 max-w-3xl text-[13px] leading-relaxed text-[var(--muted)] sm:text-sm">
                            {pair.solution}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={item}>
                <div className="max-w-3xl">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
                    03
                  </span>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
                    {caseStudy.features.title}
                  </h2>
                </div>
                <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {caseStudy.features.items.map((feature) => {
                    const { name, description } = splitFeature(feature);
                    return (
                      <article
                        key={feature}
                        className="flex gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4"
                      >
                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/15 text-[var(--accent-text)]">
                          <Sparkles className="size-4" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-sm font-semibold leading-snug text-[var(--foreground)]">
                            {name}
                          </h3>
                          {description && (
                            <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                              {description}
                            </p>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div variants={item}>
                <div className="rounded-2xl border border-[var(--surface-border)] bg-[linear-gradient(135deg,var(--card-gradient-from),var(--card-gradient-to))] p-5 sm:p-6">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
                    04
                  </span>
                  <h2 className="mt-3 max-w-3xl text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
                    {t("engineeringResults")}
                  </h2>
                  <ul className="mt-5 max-w-3xl space-y-3">
                    {caseStudy.results.items.map((entry) => (
                      <ResultItem key={entry} text={entry} />
                    ))}
                  </ul>
                </div>
              </motion.div>
            </>
          ) : (
            <motion.div variants={item}>
              <div className="max-w-3xl">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--accent-text)]">
                  01
                </span>
                <h2 className="mt-3 text-2xl font-bold tracking-tight text-[var(--foreground)] md:text-3xl">
                  {t("projectDetails")}
                </h2>
              </div>
              <ul className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
                {details.map((detail) => (
                  <li
                    key={detail}
                    className="flex gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 text-sm leading-relaxed text-[var(--muted)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 size-4 shrink-0 text-[var(--accent-text)]"
                      aria-hidden
                    />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </motion.div>
      </section>

      <section className="border-t border-[var(--surface-border)] px-4 py-8 md:py-10">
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
              className="group flex items-center gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--muted)] transition-transform duration-200 group-hover:-translate-x-0.5">
                <ArrowLeft className="size-4" aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  {t("previousProject")}
                </span>
                <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--foreground)]">
                  {tProjects(`${previousProject.id}.title`)}
                </span>
              </span>
            </Link>
          </motion.div>

          <motion.div variants={item}>
            <Link
              href={`/projects/${nextProject.id}`}
              className="group flex items-center justify-end gap-3 rounded-2xl border border-[var(--surface-border)] bg-[var(--inner-bg)] p-4 text-right transition-colors duration-200 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  {t("nextProject")}
                </span>
                <span className="mt-0.5 block truncate text-sm font-semibold text-[var(--foreground)]">
                  {tProjects(`${nextProject.id}.title`)}
                </span>
              </span>
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--muted)] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-4" aria-hidden />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
